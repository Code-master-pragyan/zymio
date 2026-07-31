const { Recipe, User, Follow } = require('../models');
const { ApiError } = require('../utils/apiError');
const { sendResponse } = require('../utils/response');
const { getIO } = require('../socket/socket');
const jwt = require('jsonwebtoken');

const getUserIdFromReq = (req) => {
  const token = req.cookies?.jwt;
  if (!token) return null;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded.id;
  } catch (e) {
    return null;
  }
};

const createRecipe = async (req, res, next) => {
  try {
    const { title, description, ingredients, steps, cookTime, prepTime, servings, visibility, recipeImage, thought } = req.body;

    if (!title || !ingredients?.length || !steps?.length) {
      throw new ApiError(400, 'Title, ingredients, and steps are required');
    }

    const newRecipe = await Recipe.create({
      author: req.user._id,
      title,
      description: description || '',
      ingredients,
      steps,
      cookTime: cookTime || 0,
      prepTime: prepTime || 0,
      servings: servings || 1,
      visibility: visibility || 'public',
      recipeImage: recipeImage || '',
      thought: thought || ''
    });

    // Increment user recipes count
    await User.findByIdAndUpdate(req.user._id, { $inc: { recipesCount: 1 } });

    // Populate author for the socket event
    const populatedRecipe = await Recipe.findById(newRecipe._id)
      .populate('author', 'username fullName profileImage isVerified')
      .lean();

    try {
      const io = getIO();
      // Find all followers of the author
      const followers = await Follow.find({ following: req.user._id }).lean();
      
      // Emit to author themselves
      io.to(req.user._id.toString()).emit('new-post', populatedRecipe);
      
      // Emit to all online followers
      followers.forEach(followDoc => {
        io.to(followDoc.follower.toString()).emit('new-post', populatedRecipe);
      });
    } catch (socketErr) {
      // Don't fail the request if socket fails
      console.error('Socket emission failed:', socketErr);
    }

    sendResponse(res, 201, newRecipe, 'Recipe created successfully');
  } catch (error) {
    next(error);
  }
};

const getRecipeById = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id).populate('author', 'username fullName profileImage');
    
    if (!recipe) {
      throw new ApiError(404, 'Recipe not found');
    }

    const currentUserId = getUserIdFromReq(req);
    let isLiked = false;
    let isSaved = false;

    if (currentUserId) {
      const { Like, SavedRecipe } = require('../models');
      const like = await Like.findOne({ user: currentUserId, recipe: recipe._id }).lean();
      const saved = await SavedRecipe.findOne({ user: currentUserId, recipe: recipe._id }).lean();
      isLiked = !!like;
      isSaved = !!saved;
    }

    const recipeWithEngagement = {
      ...recipe.toObject(),
      isLiked,
      isSaved
    };

    sendResponse(res, 200, recipeWithEngagement, 'Recipe retrieved successfully');
  } catch (error) {
    next(error);
  }
};

const updateRecipe = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    
    if (!recipe) {
      throw new ApiError(404, 'Recipe not found');
    }

    if (recipe.author.toString() !== req.user._id.toString()) {
      throw new ApiError(403, 'Not authorized to update this recipe');
    }

    const updatedRecipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    ).populate('author', 'username fullName profileImage');

    sendResponse(res, 200, updatedRecipe, 'Recipe updated successfully');
  } catch (error) {
    next(error);
  }
};

const deleteRecipe = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    
    if (!recipe) {
      throw new ApiError(404, 'Recipe not found');
    }

    if (recipe.author.toString() !== req.user._id.toString()) {
      throw new ApiError(403, 'Not authorized to delete this recipe');
    }

    await Recipe.findByIdAndDelete(req.params.id);
    
    // Decrement user recipes count
    await User.findByIdAndUpdate(req.user._id, { $inc: { recipesCount: -1 } });

    sendResponse(res, 200, null, 'Recipe deleted successfully');
  } catch (error) {
    next(error);
  }
};

const getUserRecipes = async (req, res, next) => {
  try {
    const { username } = req.params;
    const user = await User.findOne({ username });
    
    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    const recipes = await Recipe.find({ author: user._id })
      .sort({ createdAt: -1 })
      .populate('author', 'username fullName profileImage');

    const currentUserId = getUserIdFromReq(req);
    let likedSet = new Set();
    let savedSet = new Set();

    if (currentUserId && recipes.length > 0) {
      const { Like, SavedRecipe } = require('../models');
      const recipeIds = recipes.map(r => r._id);
      
      const userLikes = await Like.find({ user: currentUserId, recipe: { $in: recipeIds } }).lean();
      likedSet = new Set(userLikes.map(l => l.recipe.toString()));

      const userSaves = await SavedRecipe.find({ user: currentUserId, recipe: { $in: recipeIds } }).lean();
      savedSet = new Set(userSaves.map(s => s.recipe.toString()));
    }

    const recipesWithEngagement = recipes.map(r => ({
      ...r.toObject(),
      isLiked: likedSet.has(r._id.toString()),
      isSaved: savedSet.has(r._id.toString())
    }));

    sendResponse(res, 200, recipesWithEngagement, 'User recipes retrieved successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createRecipe,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
  getUserRecipes
};
