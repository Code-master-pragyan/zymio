const { Notification, User } = require('../models');
const { getIO } = require('../socket/socket');
const mongoose = require('mongoose');

class NotificationService {
  /**
   * Helper to emit socket event
   */
  async emitSocketEvent(recipientId, eventName, notificationData) {
    try {
      const io = getIO();
      // Populate actor details for the socket payload
      const populatedNotification = await Notification.findById(notificationData._id)
        .populate('actor', 'username fullName profileImage')
        .populate('previewActors', 'username fullName profileImage')
        .lean();
        
      io.to(recipientId.toString()).emit(eventName, populatedNotification);
    } catch (error) {
      console.error(`Socket emission failed for ${eventName}:`, error);
    }
  }

  /**
   * Create or update a Like Notification (with aggregation)
   */
  async handleLike(recipientId, actorId, postId) {
    if (recipientId.toString() === actorId.toString()) return null;

    const aggregationKey = `like_${postId}`;
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

    // Find a recent notification for this post to aggregate
    let notification = await Notification.findOne({
      recipient: recipientId,
      type: 'like',
      aggregationKey,
      createdAt: { $gte: twentyFourHoursAgo }
    });

    if (notification) {
      // If actor already in preview, don't increment, just update read status and date
      if (!notification.previewActors.includes(actorId)) {
        notification.previewActors.unshift(actorId); // Add to front
        if (notification.previewActors.length > 3) {
          notification.previewActors.pop(); // Keep max 3 previews
        }
        notification.aggregationCount += 1;
      }
      
      notification.isRead = false;
      notification.actor = actorId; // Latest actor is the main actor
      notification.updatedAt = new Date(); // bump updated time
      
      await notification.save();
      await this.emitSocketEvent(recipientId, 'notification:update', notification);
      
      return notification;
    } else {
      // Create new
      notification = await Notification.create({
        recipient: recipientId,
        actor: actorId,
        type: 'like',
        post: postId,
        aggregationKey,
        aggregationCount: 1,
        previewActors: [actorId]
      });

      await this.emitSocketEvent(recipientId, 'notification:new', notification);
      return notification;
    }
  }

  /**
   * Handle Unlike (remove from aggregation)
   */
  async handleUnlike(recipientId, actorId, postId) {
    const aggregationKey = `like_${postId}`;
    
    // Find the latest like notification that contains this actor
    let notification = await Notification.findOne({
      recipient: recipientId,
      type: 'like',
      aggregationKey,
      previewActors: actorId
    }).sort({ createdAt: -1 });

    if (!notification) return;

    notification.previewActors = notification.previewActors.filter(
      id => id.toString() !== actorId.toString()
    );
    notification.aggregationCount = Math.max(0, notification.aggregationCount - 1);

    if (notification.aggregationCount === 0) {
      // No more likes, delete the notification
      await Notification.findByIdAndDelete(notification._id);
      // No socket event needed for deletion (unless we want to remove from UI)
    } else {
      // Re-assign main actor to the most recent in preview (if available)
      if (notification.previewActors.length > 0) {
        notification.actor = notification.previewActors[0];
      }
      await notification.save();
      await this.emitSocketEvent(recipientId, 'notification:update', notification);
    }
  }

  /**
   * Create Comment Notification
   */
  async handleComment(recipientId, actorId, postId, commentId) {
    if (recipientId.toString() === actorId.toString()) return null;

    const notification = await Notification.create({
      recipient: recipientId,
      actor: actorId,
      type: 'comment',
      post: postId,
      comment: commentId
    });

    await this.emitSocketEvent(recipientId, 'notification:new', notification);
    return notification;
  }

  /**
   * Create Follow Notification
   */
  async handleFollow(recipientId, actorId) {
    if (recipientId.toString() === actorId.toString()) return null;

    // To prevent spam, check if there's already a follow notification recently
    const recent = await Notification.findOne({
      recipient: recipientId,
      actor: actorId,
      type: 'follow',
      createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
    });

    if (recent) return recent;

    const notification = await Notification.create({
      recipient: recipientId,
      actor: actorId,
      type: 'follow'
    });

    await this.emitSocketEvent(recipientId, 'notification:new', notification);
    return notification;
  }

  /**
   * Handle Unfollow
   */
  async handleUnfollow(recipientId, actorId) {
    await Notification.deleteMany({
      recipient: recipientId,
      actor: actorId,
      type: 'follow'
    });
  }

  /**
   * Create Tip Notification
   */
  async handleTip(recipientId, actorId, postId, amount) {
    if (recipientId.toString() === actorId.toString()) return null;

    const notification = await Notification.create({
      recipient: recipientId,
      actor: actorId,
      type: 'tip',
      post: postId,
      tipAmount: amount
    });

    await this.emitSocketEvent(recipientId, 'notification:new', notification);
    return notification;
  }
}

module.exports = new NotificationService();
