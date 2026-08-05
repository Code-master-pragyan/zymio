const mongoose = require('mongoose');

const tipSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    post: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Recipe',
      required: true,
      index: true
    },
    amount: {
      type: Number,
      required: true,
      min: 20, // Min INR 20
      max: 10000 // Max INR 10000
    },
    currency: {
      type: String,
      default: 'INR'
    },
    razorpayOrderId: {
      type: String,
      required: true,
      unique: true
    },
    razorpayPaymentId: {
      type: String,
      sparse: true, // Only exists after successful payment
      unique: true
    },
    paymentStatus: {
      type: String,
      enum: ['created', 'pending', 'authorized', 'paid', 'failed', 'refunded', 'cancelled'],
      default: 'created',
      index: true
    },
    paymentMode: {
      type: String,
      default: 'test',
      enum: ['test'] // Hardcode to test for demo
    },
    settlementMode: {
      type: String,
      default: 'simulated'
    },
    simulatedSettlementStatus: {
      type: String,
      enum: ['pending', 'credited'],
      default: 'pending'
    }
  },
  {
    timestamps: true
  }
);

// Index to quickly fetch successful tips for a user
tipSchema.index({ recipient: 1, paymentStatus: 1, createdAt: -1 });

const Tip = mongoose.model('Tip', tipSchema);
module.exports = Tip;
