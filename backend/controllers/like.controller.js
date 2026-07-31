const { Recipe, Like } = require('../models');
const { ApiError } = require('../utils/apiError');
const { sendResponse } = require('../utils/response');
const { getIO } = require('../socket/socket');
const notificationService = require('../services/notification.service');

const toggleLike = async (req, res, next) => {
  try {
    const { postId } = req.params;
    const userId = req.user._id;

    // Validate the recipe exists and is accessible
    const recipe = await Recipe.findById(postId);
    if (!recipe) {
      throw new ApiError(404, 'Post not found');
    }
    if (recipe.status === 'archived') {
      throw new ApiError(404, 'This post is no longer available');
    }

    // Check if user already liked this post
    const existingLike = await Like.findOne({ user: userId, recipe: postId });

    let liked;
    let updatedRecipe;

    if (existingLike) {
      // Unlike — remove like doc and decrement count
      await Like.deleteOne({ _id: existingLike._id });
      updatedRecipe = await Recipe.findByIdAndUpdate(
        postId,
        { $inc: { likesCount: -1 } },
        { new: true }
      );
      liked = false;
      // Handle unlike notification
      if (updatedRecipe && updatedRecipe.author) {
        await notificationService.handleUnlike(updatedRecipe.author, userId, postId);
      }
    } else {
      // Like — create like doc and increment count
      await Like.create({ user: userId, recipe: postId });
      updatedRecipe = await Recipe.findByIdAndUpdate(
        postId,
        { $inc: { likesCount: 1 } },
        { new: true }
      );
      liked = true;
      // Handle like notification
      if (updatedRecipe && updatedRecipe.author) {
        await notificationService.handleLike(updatedRecipe.author, userId, postId);
      }
    }

    // Ensure likeCount never goes below 0
    const likeCount = Math.max(updatedRecipe.likesCount, 0);

    // Broadcast real-time update via Socket.IO
    try {
      const io = getIO();
      io.emit('post-liked', {
        postId: postId.toString(),
        likedBy: userId.toString(),
        likeCount,
        actor: req.user.username,
        createdAt: new Date().toISOString()
      });
    } catch (socketErr) {
      // Don't fail the API response if socket emission fails
      console.error('Socket emission failed for post-liked:', socketErr);
    }

    sendResponse(res, 200, { liked, likeCount, postId }, liked ? 'Post liked' : 'Post unliked');
  } catch (error) {
    next(error);
  }
};

module.exports = { toggleLike };
