const { Recipe, Follow, Like, SavedRecipe } = require('../models');
const { sendResponse } = require('../utils/response');
const { DIET_COMPATIBILITY_MAP, DIET_FILTER_MAP } = require('../utils/dietary.constants');
const { User } = require('../models');

const getFeed = async (req, res, next) => {
  try {
    const currentUserId = req.user._id;
    const { cursor, limit = 10, diet, tags } = req.query;
    const limitNum = parseInt(limit, 10);

    // 1. Get all users the current user is following
    const followDocs = await Follow.find({ follower: currentUserId }).lean();
    const followingIds = followDocs.map((doc) => doc.following);

    // 2. Feed includes current user's posts + followed users' posts
    const authorIds = [...followingIds, currentUserId];

    // 3. Build query
    const query = {
      author: { $in: authorIds },
      visibility: 'public',
      status: 'published'
    };

    // Get user preferences if no query filters are provided
    let activeDiet = diet;
    let isExplicitFilter = !!diet;
    let activeTags = tags ? tags.split(',') : [];

    if (!activeDiet && (!tags || tags.length === 0)) {
      const user = await User.findById(currentUserId).lean();
      if (user?.preferences?.dietaryPreferences) {
        if (user.preferences.dietaryPreferences.primaryDiets?.length > 0) {
          activeDiet = user.preferences.dietaryPreferences.primaryDiets[0];
          isExplicitFilter = false;
        }
        if (user.preferences.dietaryPreferences.dietaryTags?.length > 0) {
          activeTags = user.preferences.dietaryPreferences.dietaryTags;
        }
      }
    }

    if (activeDiet) {
      if (isExplicitFilter && DIET_FILTER_MAP[activeDiet]) {
        query.primaryDiet = { $in: DIET_FILTER_MAP[activeDiet] };
      } else if (!isExplicitFilter && DIET_COMPATIBILITY_MAP[activeDiet]) {
        query.primaryDiet = { $in: DIET_COMPATIBILITY_MAP[activeDiet] };
      }
    }

    if (activeTags.length > 0) {
      query.dietaryTags = { $all: activeTags };
    }

    if (cursor) {
      query.createdAt = { $lt: new Date(cursor) };
    }

    // 4. Execute query with limit + 1 to check for hasMore
    const posts = await Recipe.find(query)
      .sort({ createdAt: -1 })
      .limit(limitNum + 1)
      .populate('author', 'username fullName profileImage isVerified')
      .lean();

    // 5. Determine pagination metadata
    const hasMore = posts.length > limitNum;
    if (hasMore) {
      posts.pop(); // Remove the extra post
    }

    const nextCursor = posts.length > 0 ? posts[posts.length - 1].createdAt : null;

    // 6. Batch-query which posts the current user has liked and saved
    const postIds = posts.map(p => p._id);
    const userLikes = await Like.find({ user: currentUserId, recipe: { $in: postIds } }).lean();
    const likedSet = new Set(userLikes.map(l => l.recipe.toString()));

    const userSaves = await SavedRecipe.find({ user: currentUserId, recipe: { $in: postIds } }).lean();
    const savedSet = new Set(userSaves.map(s => s.recipe.toString()));

    const postsWithLikedAndSaved = posts.map(p => ({
      ...p,
      isLiked: likedSet.has(p._id.toString()),
      isSaved: savedSet.has(p._id.toString())
    }));

    sendResponse(res, 200, { posts: postsWithLikedAndSaved, nextCursor, hasMore }, 'Feed retrieved successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = { getFeed };
