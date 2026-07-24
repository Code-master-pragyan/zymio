const { Recipe, User } = require('../models');
const { ApiError } = require('../utils/apiError');
const { sendResponse } = require('../utils/response');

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

    sendResponse(res, 200, recipe, 'Recipe retrieved successfully');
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

    sendResponse(res, 200, recipes, 'User recipes retrieved successfully');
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
