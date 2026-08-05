const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { searchUsers, toggleFollow, checkFollowStatus, getFollowers, getFollowing, getSuggestedUsers } = require('../controllers/user.controller');

// Search users — must be before /:id routes to avoid conflict
router.get('/search', auth, searchUsers);

// Suggested users — must be before /:id routes to avoid conflict
router.get('/suggested', auth, getSuggestedUsers);

// Follow status check
router.get('/:id/follow-status', auth, checkFollowStatus);

// Get followers and following
router.get('/:id/followers', auth, getFollowers);
router.get('/:id/following', auth, getFollowing);

// Toggle follow/unfollow
router.post('/:id/follow', auth, toggleFollow);

module.exports = router;
