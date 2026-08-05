const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    actor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    type: {
      type: String,
      enum: ['like', 'comment', 'follow', 'save', 'recipe', 'system', 'tip'],
      required: true
    },
    post: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Recipe',
      default: null
    },
    comment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Comment',
      default: null
    },
    tipAmount: {
      type: Number,
      default: null
    },
    // For grouping similar notifications (e.g., likes on the same post)
    aggregationKey: {
      type: String,
      default: null,
      index: true
    },
    // Total number of aggregated actors (e.g. "and X others")
    aggregationCount: {
      type: Number,
      default: 0
    },
    // Previews of actors in this aggregated notification
    previewActors: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }],
    isRead: {
      type: Boolean,
      default: false
    },
    expiresAt: {
      type: Date,
      default: () => new Date(Date.now() + 60 * 24 * 60 * 60 * 1000) // 60 days from now
    }
  },
  {
    timestamps: true
  }
);

// Index on createdAt to allow easy sorting of notifications (most recent first)
notificationSchema.index({ createdAt: -1 });

// TTL Index to automatically delete documents when expiresAt is reached
notificationSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const Notification = mongoose.model('Notification', notificationSchema);
module.exports = Notification;
