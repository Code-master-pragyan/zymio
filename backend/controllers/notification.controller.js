const { Notification } = require('../models');
const { sendResponse } = require('../utils/response');
const { ApiError } = require('../utils/apiError');
const { getIO } = require('../socket/socket');

const getNotifications = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { cursor, limit = 20, type = 'all' } = req.query;
    const limitNum = parseInt(limit, 10);

    const query = { recipient: userId };

    if (type !== 'all') {
      // type can be 'like', 'comment', 'follow'
      if (['like', 'comment', 'follow'].includes(type)) {
        query.type = type;
      }
    }

    if (cursor) {
      query.createdAt = { $lt: new Date(cursor) };
    }

    const notifications = await Notification.find(query)
      .sort({ createdAt: -1 })
      .limit(limitNum + 1)
      .populate('actor', 'username fullName profileImage isVerified')
      .populate('previewActors', 'username fullName profileImage')
      .populate({
        path: 'post',
        select: 'mediaUrls title'
      })
      .populate({
        path: 'comment',
        select: 'content'
      })
      .lean();

    const hasMore = notifications.length > limitNum;
    if (hasMore) {
      notifications.pop();
    }

    const nextCursor = notifications.length > 0 ? notifications[notifications.length - 1].createdAt : null;

    sendResponse(res, 200, { notifications, nextCursor, hasMore }, 'Notifications retrieved');
  } catch (error) {
    next(error);
  }
};

const getUnreadCount = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const count = await Notification.countDocuments({ recipient: userId, isRead: false });
    
    sendResponse(res, 200, { count }, 'Unread count retrieved');
  } catch (error) {
    next(error);
  }
};

const markAsRead = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    if (id === 'all') {
      await Notification.updateMany({ recipient: userId, isRead: false }, { isRead: true });
      
      try {
        const io = getIO();
        io.to(userId.toString()).emit('notification:read-all');
      } catch (err) {}
      
      return sendResponse(res, 200, null, 'All notifications marked as read');
    }

    const notification = await Notification.findOneAndUpdate(
      { _id: id, recipient: userId },
      { isRead: true },
      { new: true }
    );

    if (!notification) {
      throw new ApiError(404, 'Notification not found');
    }

    try {
      const io = getIO();
      io.to(userId.toString()).emit('notification:read', { id });
    } catch (err) {}

    sendResponse(res, 200, notification, 'Notification marked as read');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getNotifications,
  getUnreadCount,
  markAsRead
};
