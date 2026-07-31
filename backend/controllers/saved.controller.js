const { SavedRecipe, Recipe, Like } = require('../models');
const { ApiError } = require('../utils/apiError');
const { sendResponse } = require('../utils/response');

const toggleSave = async (req, res, next) => {
  try {
    const { postId } = req.params;
    const userId = req.user._id;

    // Verify recipe exists
    const recipe = await Recipe.findById(postId);
    if (!recipe) {
      throw new ApiError(404, 'Recipe not found');
    }

    const existingSave = await SavedRecipe.findOne({
      user: userId,
      recipe: postId
    });

    let isSaved;

    if (existingSave) {
      // Unsave
      await SavedRecipe.deleteOne({ _id: existingSave._id });
      isSaved = false;
    } else {
      // Save
      await SavedRecipe.create({ user: userId, recipe: postId });
      isSaved = true;
    }

    // Optional: get count if needed later
    const savedCount = await SavedRecipe.countDocuments({ recipe: postId });

    sendResponse(res, 200, {
      isSaved,
      postId,
      savedCount
    }, isSaved ? 'Recipe saved successfully' : 'Recipe removed from saved');
  } catch (error) {
    next(error);
  }
};

const getSavedRecipes = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { cursor, limit = 10, search, sortBy = 'newest_saved' } = req.query;
    const limitNum = parseInt(limit, 10);

    // Initial query on SavedRecipe
    const savedQuery = { user: userId };

    // Set sorting for SavedRecipe
    let sortObj = {};
    if (sortBy === 'newest_saved') sortObj.savedAt = -1;
    else if (sortBy === 'oldest_saved') sortObj.savedAt = 1;

    // Handle cursor for savedAt sorting
    if (cursor) {
       if (sortBy === 'newest_saved') {
          savedQuery.savedAt = { $lt: new Date(cursor) };
       } else if (sortBy === 'oldest_saved') {
          savedQuery.savedAt = { $gt: new Date(cursor) };
       }
    }

    let savedDocs;
    let nextCursor = null;
    let hasMore = false;
    
    // If we are sorting by recipe creation date or searching, we might need to 
    // fetch all saved IDs first, then query the Recipe collection directly.
    // To keep pagination efficient, if sorting by recipe fields, we query recipes.
    
    if (sortBy === 'newest_recipe' || sortBy === 'oldest_recipe' || search) {
       // Fetch all saved recipe IDs for this user
       const allSaved = await SavedRecipe.find({ user: userId }).select('recipe').lean();
       const recipeIds = allSaved.map(s => s.recipe);
       
       const recipeQuery = { _id: { $in: recipeIds } };
       
       if (search) {
          const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          recipeQuery.$or = [
            { title: { $regex: escapedSearch, $options: 'i' } },
            { description: { $regex: escapedSearch, $options: 'i' } },
            { 'ingredients.item': { $regex: escapedSearch, $options: 'i' } },
          ];
       }
       
       let recipeSort = {};
       if (sortBy === 'newest_recipe') recipeSort.createdAt = -1;
       else if (sortBy === 'oldest_recipe') recipeSort.createdAt = 1;
       
       if (cursor) {
          if (sortBy === 'newest_recipe') recipeQuery.createdAt = { $lt: new Date(cursor) };
          else if (sortBy === 'oldest_recipe') recipeQuery.createdAt = { $gt: new Date(cursor) };
       }
       
       const recipes = await Recipe.find(recipeQuery)
          .sort(recipeSort)
          .limit(limitNum + 1)
          .populate('author', 'username fullName profileImage isVerified')
          .lean();
          
       hasMore = recipes.length > limitNum;
       if (hasMore) recipes.pop();
       
       if (recipes.length > 0) {
          nextCursor = recipes[recipes.length - 1].createdAt;
       }
       
       // Add isSaved and isLiked
       const userLikes = await Like.find({ user: userId, recipe: { $in: recipes.map(r => r._id) } }).lean();
       const likedSet = new Set(userLikes.map(l => l.recipe.toString()));
       
       const populatedPosts = recipes.map(r => ({
          ...r,
          isLiked: likedSet.has(r._id.toString()),
          isSaved: true // By definition
       }));
       
       return sendResponse(res, 200, { posts: populatedPosts, nextCursor, hasMore }, 'Saved recipes retrieved successfully');
    }
    
    // Default flow: paginating by savedAt
    savedDocs = await SavedRecipe.find(savedQuery)
      .sort(sortObj)
      .limit(limitNum + 1)
      .populate({
         path: 'recipe',
         populate: {
            path: 'author',
            select: 'username fullName profileImage isVerified'
         }
      })
      .lean();
      
    // Filter out deleted recipes if any exist in the saved collection but were removed from recipes collection
    let validDocs = savedDocs.filter(doc => doc.recipe != null);
    
    hasMore = validDocs.length > limitNum;
    if (hasMore) {
       validDocs.pop();
    }
    
    if (validDocs.length > 0) {
       nextCursor = validDocs[validDocs.length - 1].savedAt;
    }
    
    const recipes = validDocs.map(doc => doc.recipe);
    
    // Add isSaved and isLiked
    const userLikes = await Like.find({ user: userId, recipe: { $in: recipes.map(r => r._id) } }).lean();
    const likedSet = new Set(userLikes.map(l => l.recipe.toString()));
    
    const populatedPosts = recipes.map(r => ({
       ...r,
       isLiked: likedSet.has(r._id.toString()),
       isSaved: true
    }));

    sendResponse(res, 200, { posts: populatedPosts, nextCursor, hasMore }, 'Saved recipes retrieved successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = { toggleSave, getSavedRecipes };
