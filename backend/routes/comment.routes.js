const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { getComments, createComment, createReply, toggleCommentLike } = require('../controllers/comment.controller');

// Mount under /api/posts for post-specific comment routes
const postCommentRouter = express.Router({ mergeParams: true });
postCommentRouter.get('/:postId/comments', getComments);
postCommentRouter.post('/:postId/comments', auth, createComment);

// Mount under /api/comments for comment-specific routes (replies, likes)
const commentActionRouter = express.Router();
commentActionRouter.post('/:commentId/reply', auth, createReply);
commentActionRouter.post('/:commentId/like', auth, toggleCommentLike);

module.exports = {
  postCommentRouter,
  commentActionRouter
};
