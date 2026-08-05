const { User, Follow } = require('../models');
const { ApiError } = require('../utils/apiError');
const { sendResponse } = require('../utils/response');
const notificationService = require('../services/notification.service');

const searchUsers = async (req, res, next) => {
  try {
    const { q } = req.query;
    const limit = parseInt(req.query.limit) || 20;
    const loggedInUserId = req.user._id;

    if (!q || q.trim().length === 0) {
      return sendResponse(res, 200, [], 'No search query provided');
    }

    // Escape special regex characters from user input
    const escapedQuery = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    const users = await User.find({
      _id: { $ne: loggedInUserId },
      status: 'active',
      $or: [
        { username: { $regex: escapedQuery, $options: 'i' } },
        { fullName: { $regex: escapedQuery, $options: 'i' } }
      ]
    })
      .select('username fullName profileImage bio followersCount followingCount isVerified')
      .sort({ fullName: 1 })
      .limit(limit)
      .lean();

    // Check follow status for each user
    const followDocs = await Follow.find({
      follower: loggedInUserId,
      following: { $in: users.map(u => u._id) }
    }).lean();

    const followingSet = new Set(followDocs.map(f => f.following.toString()));

    const usersWithFollowStatus = users.map(user => ({
      ...user,
      isFollowing: followingSet.has(user._id.toString())
    }));

    sendResponse(res, 200, usersWithFollowStatus, 'Users retrieved successfully');
  } catch (error) {
    next(error);
  }
};

const toggleFollow = async (req, res, next) => {
  try {
    const targetUserId = req.params.id;
    const currentUserId = req.user._id;

    // Prevent self-follow
    if (targetUserId === currentUserId.toString()) {
      throw new ApiError(400, 'You cannot follow yourself');
    }

    // Verify target user exists
    const targetUser = await User.findById(targetUserId);
    if (!targetUser) {
      throw new ApiError(404, 'User not found');
    }

    // Check if already following
    const existingFollow = await Follow.findOne({
      follower: currentUserId,
      following: targetUserId
    });

    let isFollowing;

    if (existingFollow) {
      // Unfollow
      await Follow.deleteOne({ _id: existingFollow._id });
      await User.findByIdAndUpdate(currentUserId, { $inc: { followingCount: -1 } });
      await User.findByIdAndUpdate(targetUserId, { $inc: { followersCount: -1 } });
      isFollowing = false;
      await notificationService.handleUnfollow(targetUserId, currentUserId);
    } else {
      // Follow
      await Follow.create({ follower: currentUserId, following: targetUserId });
      await User.findByIdAndUpdate(currentUserId, { $inc: { followingCount: 1 } });
      await User.findByIdAndUpdate(targetUserId, { $inc: { followersCount: 1 } });
      isFollowing = true;
      await notificationService.handleFollow(targetUserId, currentUserId);
    }

    // Fetch updated counts
    const updatedTarget = await User.findById(targetUserId).select('followersCount followingCount').lean();

    sendResponse(res, 200, {
      isFollowing,
      followersCount: updatedTarget.followersCount,
      followingCount: updatedTarget.followingCount
    }, isFollowing ? 'Followed successfully' : 'Unfollowed successfully');
  } catch (error) {
    next(error);
  }
};

const checkFollowStatus = async (req, res, next) => {
  try {
    const targetUserId = req.params.id;
    const currentUserId = req.user._id;

    const existingFollow = await Follow.findOne({
      follower: currentUserId,
      following: targetUserId
    });

    sendResponse(res, 200, { isFollowing: !!existingFollow }, 'Follow status retrieved');
  } catch (error) {
    next(error);
  }
};

const getFollowers = async (req, res, next) => {
  try {
    const targetUserId = req.params.id;
    const currentUserId = req.user._id;

    const followers = await Follow.find({ following: targetUserId })
      .populate('follower', 'username fullName profileImage isVerified')
      .lean();

    const currentUserFollowing = await Follow.find({
      follower: currentUserId,
      following: { $in: followers.map(f => f.follower._id) }
    }).lean();

    const followingSet = new Set(currentUserFollowing.map(f => f.following.toString()));

    const result = followers.map(f => ({
      _id: f.follower._id,
      username: f.follower.username,
      fullName: f.follower.fullName,
      profileImage: f.follower.profileImage,
      isVerified: f.follower.isVerified,
      isFollowing: followingSet.has(f.follower._id.toString())
    }));

    sendResponse(res, 200, result, 'Followers retrieved successfully');
  } catch (error) {
    next(error);
  }
};

const getFollowing = async (req, res, next) => {
  try {
    const targetUserId = req.params.id;
    const currentUserId = req.user._id;

    const following = await Follow.find({ follower: targetUserId })
      .populate('following', 'username fullName profileImage isVerified')
      .lean();

    let followingSet = new Set();
    if (targetUserId !== currentUserId.toString()) {
       const currentUserFollowing = await Follow.find({
          follower: currentUserId,
          following: { $in: following.map(f => f.following._id) }
       }).lean();
       followingSet = new Set(currentUserFollowing.map(f => f.following.toString()));
    } else {
       following.forEach(f => followingSet.add(f.following._id.toString()));
    }

    const result = following.map(f => ({
      _id: f.following._id,
      username: f.following.username,
      fullName: f.following.fullName,
      profileImage: f.following.profileImage,
      isVerified: f.following.isVerified,
      isFollowing: followingSet.has(f.following._id.toString())
    }));

    sendResponse(res, 200, result, 'Following retrieved successfully');
  } catch (error) {
    next(error);
  }
};

const getSuggestedUsers = async (req, res, next) => {
  try {
    const currentUserId = req.user._id;
    
    // Find active users excluding current user, sorted by followersCount desc, then username
    const users = await User.find({
      _id: { $ne: currentUserId },
      status: 'active'
    })
      .select('username fullName profileImage followersCount followingCount isVerified')
      .sort({ followersCount: -1, username: 1 })
      .limit(5)
      .lean();

    // Check if current user is following them
    const followDocs = await Follow.find({
      follower: currentUserId,
      following: { $in: users.map(u => u._id) }
    }).lean();

    const followingSet = new Set(followDocs.map(f => f.following.toString()));

    const result = users.map(user => ({
      ...user,
      isFollowing: followingSet.has(user._id.toString())
    }));

    sendResponse(res, 200, result, 'Suggested users retrieved successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = { searchUsers, toggleFollow, checkFollowStatus, getFollowers, getFollowing, getSuggestedUsers };
