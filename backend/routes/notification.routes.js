const express = require('express');
const { getNotifications, getUnreadCount, markAsRead } = require('../controllers/notification.controller');
const auth = require('../middlewares/auth.js');

const router = express.Router();

// All notification routes require authentication
router.use(auth);

router.route('/')
  .get(getNotifications);

router.route('/unread')
  .get(getUnreadCount);

router.route('/:id/read')
  .put(markAsRead);

module.exports = router;
