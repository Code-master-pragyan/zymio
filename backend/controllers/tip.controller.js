const Razorpay = require('razorpay');
const crypto = require('crypto');
const { Tip, Recipe, CreatorPaymentProfile } = require('../models');
const { ApiError } = require('../utils/apiError');
const { sendResponse } = require('../utils/response');
const notificationService = require('../services/notification.service');

// Initialize Razorpay instance
let razorpay;
if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
  razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
  });
}

/**
 * Creates a Razorpay order for a tip
 */
const createOrder = async (req, res, next) => {
  try {
    if (!razorpay) {
      throw new ApiError(500, 'Payment gateway not configured');
    }

    const { postId, amount } = req.body;
    const senderId = req.user._id;

    if (!postId || !amount || amount < 20 || amount > 10000) {
      throw new ApiError(400, 'Invalid request. Amount must be between ₹20 and ₹10,000');
    }

    // 1. Fetch recipe to find creator
    const recipe = await Recipe.findById(postId);
    if (!recipe) {
      throw new ApiError(404, 'Recipe not found');
    }

    const recipientId = recipe.author;

    // 2. Reject self-tip
    if (recipientId.toString() === senderId.toString()) {
      throw new ApiError(400, 'You cannot tip your own recipe');
    }

    // 3. Verify creator accepts tips
    const paymentProfile = await CreatorPaymentProfile.findOne({ user: recipientId });
    if (!paymentProfile || !paymentProfile.earningsEnabled) {
      throw new ApiError(400, 'Creator has not enabled tips');
    }

    // 4. Convert INR to paise for Razorpay
    const amountInPaise = amount * 100;

    // 5. Create Razorpay TEST order
    const options = {
      amount: amountInPaise,
      currency: 'INR',
      receipt: `tip_rcpt_${Date.now()}`
    };

    const order = await razorpay.orders.create(options);

    // 6. Create pending Tip record
    const tip = await Tip.create({
      sender: senderId,
      recipient: recipientId,
      post: postId,
      amount: amount,
      razorpayOrderId: order.id,
      paymentStatus: 'created',
      paymentMode: 'test',
      settlementMode: 'simulated',
      simulatedSettlementStatus: 'pending'
    });

    sendResponse(res, 201, {
      keyId: process.env.RAZORPAY_KEY_ID,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency
    }, 'Order created successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * Verifies Razorpay payment signature
 */
const verifyPayment = async (req, res, next) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      throw new ApiError(400, 'Missing payment verification details');
    }

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      throw new ApiError(400, 'Missing payment verification details');
    }

    // Cryptographically verify the signature
    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest('hex');

    if (expectedSignature === razorpay_signature) {
      // Signature is valid. Use atomic update to prevent duplicate processing.
      const tip = await Tip.findOneAndUpdate(
        { razorpayOrderId: razorpay_order_id, paymentStatus: 'created' },
        { 
          $set: {
            paymentStatus: 'paid',
            razorpayPaymentId: razorpay_payment_id,
            simulatedSettlementStatus: 'credited'
          }
        },
        { new: true }
      );

      // If tip is null, it means it doesn't exist OR it was already paid.
      if (!tip) {
        const existingTip = await Tip.findOne({ razorpayOrderId: razorpay_order_id });
        if (!existingTip) {
          throw new ApiError(404, 'Order not found');
        }
        if (existingTip.paymentStatus === 'paid') {
           return sendResponse(res, 200, { success: true }, 'Payment already verified');
        }
        throw new ApiError(400, 'Order cannot be verified at this state');
      }

      // Emit real-time notification
      await notificationService.handleTip(tip.recipient, tip.sender, tip.post, tip.amount);

      sendResponse(res, 200, { success: true }, 'Payment verified successfully');
    } else {
      // Invalid signature
      await Tip.findOneAndUpdate(
        { razorpayOrderId: razorpay_order_id },
        { $set: { paymentStatus: 'failed' } }
      );
      throw new ApiError(400, 'Invalid payment signature');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  verifyPayment
};
