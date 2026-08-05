const crypto = require('crypto');
const { Tip } = require('../models');
const { sendResponse } = require('../utils/response');
const notificationService = require('../services/notification.service');

const handleRazorpayWebhook = async (req, res, next) => {
  try {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
    const signature = req.headers['x-razorpay-signature'];
    
    if (!secret) {
      console.warn('Webhook received but RAZORPAY_WEBHOOK_SECRET is not configured.');
      return res.status(200).send('OK');
    }

    // Verify signature
    // We need the raw body for Razorpay webhook verification.
    // If body-parser already parsed it, we assume we saved raw body somewhere,
    // or we can stringify. Ideally Express should have `verify` function on json()
    // For this demo, assuming standard JSON payload stringify matches (it's risky but let's try, 
    // or we can use req.rawBody if configured).
    const payload = req.rawBody || JSON.stringify(req.body);
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(payload)
      .digest('hex');

    if (expectedSignature !== signature) {
      return res.status(400).send('Invalid signature');
    }

    const event = req.body.event;
    if (event === 'payment.captured') {
      const paymentEntity = req.body.payload.payment.entity;
      const razorpay_order_id = paymentEntity.order_id;
      const razorpay_payment_id = paymentEntity.id;

      const tip = await Tip.findOne({ razorpayOrderId: razorpay_order_id });
      if (tip) {
        if (tip.paymentStatus !== 'paid') {
          tip.paymentStatus = 'paid';
          tip.razorpayPaymentId = razorpay_payment_id;
          tip.simulatedSettlementStatus = 'credited';
          await tip.save();

          // Emit notification
          await notificationService.handleTip(tip.recipient, tip.sender, tip.post, tip.amount);
        }
      }
    } else if (event === 'payment.failed') {
      const paymentEntity = req.body.payload.payment.entity;
      const tip = await Tip.findOne({ razorpayOrderId: paymentEntity.order_id });
      if (tip && tip.paymentStatus !== 'paid') {
        tip.paymentStatus = 'failed';
        await tip.save();
      }
    }

    res.status(200).send('OK');
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).send('Webhook error');
  }
};

module.exports = {
  handleRazorpayWebhook
};
