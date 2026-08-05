const mongoose = require('mongoose');

const creatorPaymentProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true
    },
    earningsEnabled: {
      type: Boolean,
      default: false
    },
    preferredPayoutMethod: {
      type: String,
      enum: ['upi', 'bank'],
      default: 'upi'
    },
    accountHolderName: {
      type: String,
      trim: true,
      default: ''
    },
    demoAccountNumber: {
      type: String,
      trim: true,
      default: ''
    },
    ifscCode: {
      type: String,
      trim: true,
      uppercase: true,
      default: ''
    },
    upiId: {
      type: String,
      trim: true,
      default: ''
    },
    paymentMode: {
      type: String,
      default: 'test',
      enum: ['test'] // Hardcode to test for demo
    }
  },
  {
    timestamps: true
  }
);

const CreatorPaymentProfile = mongoose.model('CreatorPaymentProfile', creatorPaymentProfileSchema);
module.exports = CreatorPaymentProfile;
