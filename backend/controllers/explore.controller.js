const { Recipe, Like, SavedRecipe } = require('../models');
const { sendResponse } = require('../utils/response');

/**
 * Get global chronological explore feed
 * GET /api/explore
 */
const getExploreFeed = async (req, res, next) => {
  try {
    const currentUserId = req.user?._id;
    const { cursor, limit = 10 } = req.query;
    const limitNum = Math.min(parseInt(limit, 10) || 10, 10); // cap limit at 10

    // 1. Build chronological explore query for public published posts
    const query = {
      visibility: 'public',
      status: 'published'
    };

    // 2. Parse cursor if present
    if (cursor) {
      try {
        const decoded = Buffer.from(cursor, 'base64').toString('utf8');
        const cursorObj = JSON.parse(decoded);
        
        if (cursorObj.createdAt && cursorObj.id) {
          query.$or = [
            { createdAt: { $lt: new Date(cursorObj.createdAt) } },
            { 
              createdAt: new Date(cursorObj.createdAt), 
              _id: { $lt: cursorObj.id } 
            }
          ];
        }
      } catch (err) {
        console.error('Failed to parse explore cursor:', err);
        // If invalid cursor, do not crash, just ignore and fetch page 1
      }
    }

    // 3. Query posts (limitNum + 1 to check for hasMore)
    const posts = await Recipe.find(query)
      .sort({ createdAt: -1, _id: -1 })
      .limit(limitNum + 1)
      .populate('author', 'username fullName profileImage isVerified')
      .lean();

    // 4. Determine pagination metadata
    const hasMore = posts.length > limitNum;
    if (hasMore) {
      posts.pop(); // remove the extra post
    }

    // 5. Generate nextCursor
    let nextCursor = null;
    if (posts.length > 0 && hasMore) {
      const lastPost = posts[posts.length - 1];
      const cursorObj = {
        createdAt: lastPost.createdAt,
        id: lastPost._id.toString()
      };
      nextCursor = Buffer.from(JSON.stringify(cursorObj)).toString('base64');
    }

    // 6. If user is logged in, resolve active social state (isLiked, isSaved)
    let finalizedPosts = posts;
    if (currentUserId && posts.length > 0) {
      const postIds = posts.map(p => p._id);
      
      const userLikes = await Like.find({ user: currentUserId, recipe: { $in: postIds } }).lean();
      const likedSet = new Set(userLikes.map(l => l.recipe.toString()));

      const userSaves = await SavedRecipe.find({ user: currentUserId, recipe: { $in: postIds } }).lean();
      const savedSet = new Set(userSaves.map(s => s.recipe.toString()));

      finalizedPosts = posts.map(p => ({
        ...p,
        isLiked: likedSet.has(p._id.toString()),
        isSaved: savedSet.has(p._id.toString())
      }));
    }

    sendResponse(res, 200, { posts: finalizedPosts, nextCursor, hasMore }, 'Explore feed retrieved successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = { getExploreFeed };
