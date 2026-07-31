const { Comment, Recipe } = require('../models');
const { ApiError } = require('../utils/apiError');
const { sendResponse } = require('../utils/response');
const { getIO } = require('../socket/socket');
const notificationService = require('../services/notification.service');

const getComments = async (req, res, next) => {
  try {
    const { postId } = req.params;
    const { cursor, limit = 20 } = req.query;
    const limitNum = parseInt(limit, 10);
    const userId = req.user?._id;

    const query = { recipe: postId, parentComment: null };

    if (cursor) {
      query.createdAt = { $lt: new Date(cursor) };
    }

    const comments = await Comment.find(query)
      .sort({ createdAt: -1 })
      .limit(limitNum + 1)
      .populate('author', 'username fullName profileImage isVerified')
      .lean();

    const hasMore = comments.length > limitNum;
    if (hasMore) {
      comments.pop();
    }

    const nextCursor = comments.length > 0 ? comments[comments.length - 1].createdAt : null;

    // Fetch replies count and top 2 replies for each comment
    const enrichedComments = await Promise.all(
      comments.map(async (comment) => {
        const replies = await Comment.find({ parentComment: comment._id })
          .sort({ createdAt: 1 })
          .limit(2)
          .populate('author', 'username fullName profileImage isVerified')
          .lean();

        const replyCount = await Comment.countDocuments({ parentComment: comment._id });

        return {
          ...comment,
          replies,
          replyCount,
          hasMoreReplies: replyCount > 2,
          isLiked: userId ? (comment.likedBy || []).some(id => id.toString() === userId.toString()) : false
        };
      })
    );

    sendResponse(res, 200, { comments: enrichedComments, nextCursor, hasMore }, 'Comments retrieved');
  } catch (error) {
    next(error);
  }
};

const createComment = async (req, res, next) => {
  try {
    const { postId } = req.params;
    const { content } = req.body;
    const userId = req.user._id;

    if (!content || !content.trim()) {
      throw new ApiError(400, 'Comment content cannot be empty');
    }

    const recipe = await Recipe.findById(postId);
    if (!recipe || recipe.status === 'archived') {
      throw new ApiError(404, 'Post not found');
    }

    const comment = await Comment.create({
      recipe: postId,
      author: userId,
      content: content.trim(),
      parentComment: null
    });

    await Recipe.findByIdAndUpdate(postId, { $inc: { commentsCount: 1 } });
    
    if (recipe.author) {
      await notificationService.handleComment(recipe.author, userId, postId, comment._id);
    }

    const populatedComment = await Comment.findById(comment._id)
      .populate('author', 'username fullName profileImage isVerified')
      .lean();

    const formattedComment = {
      ...populatedComment,
      replies: [],
      replyCount: 0,
      hasMoreReplies: false,
      isLiked: false
    };

    try {
      const io = getIO();
      io.to(`post:${postId}`).emit('new-comment', formattedComment);
    } catch (socketErr) {
      console.error('Socket emission failed:', socketErr);
    }

    sendResponse(res, 201, formattedComment, 'Comment added');
  } catch (error) {
    next(error);
  }
};

const createReply = async (req, res, next) => {
  try {
    const { commentId } = req.params;
    const { content } = req.body;
    const userId = req.user._id;

    if (!content || !content.trim()) {
      throw new ApiError(400, 'Reply content cannot be empty');
    }

    const parentComment = await Comment.findById(commentId);
    if (!parentComment) {
      throw new ApiError(404, 'Parent comment not found');
    }

    const recipeId = parentComment.recipe;

    const reply = await Comment.create({
      recipe: recipeId,
      author: userId,
      content: content.trim(),
      parentComment: commentId
    });

    await Recipe.findByIdAndUpdate(recipeId, { $inc: { commentsCount: 1 } });

    if (parentComment.author) {
      // Notify parent comment author about the reply
      await notificationService.handleComment(parentComment.author, userId, recipeId, reply._id);
    }

    const populatedReply = await Comment.findById(reply._id)
      .populate('author', 'username fullName profileImage isVerified')
      .lean();

    const formattedReply = {
      ...populatedReply,
      isLiked: false
    };

    try {
      const io = getIO();
      io.to(`post:${recipeId}`).emit('new-reply', {
        parentCommentId: commentId,
        reply: formattedReply
      });
    } catch (socketErr) {
      console.error('Socket emission failed:', socketErr);
    }

    sendResponse(res, 201, formattedReply, 'Reply added');
  } catch (error) {
    next(error);
  }
};

const toggleCommentLike = async (req, res, next) => {
  try {
    const { commentId } = req.params;
    const userId = req.user._id;

    const comment = await Comment.findById(commentId);
    if (!comment) {
      throw new ApiError(404, 'Comment not found');
    }

    const likedBy = comment.likedBy || [];
    const isLiked = likedBy.some(id => id.toString() === userId.toString());

    let updatedComment;

    if (isLiked) {
      updatedComment = await Comment.findByIdAndUpdate(
        commentId,
        {
          $pull: { likedBy: userId },
          $inc: { likesCount: -1 }
        },
        { new: true }
      );
    } else {
      updatedComment = await Comment.findByIdAndUpdate(
        commentId,
        {
          $addToSet: { likedBy: userId },
          $inc: { likesCount: 1 }
        },
        { new: true }
      );
    }

    sendResponse(
      res,
      200,
      { liked: !isLiked, likesCount: Math.max(updatedComment.likesCount, 0) },
      !isLiked ? 'Comment liked' : 'Comment unliked'
    );
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getComments,
  createComment,
  createReply,
  toggleCommentLike
};
