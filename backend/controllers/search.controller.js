const { sendResponse } = require('../utils/response');
const Recipe = require('../models/Recipe.model');
const { DIET_FILTER_MAP } = require('../utils/dietary.constants');

const searchRecipes = async (req, res, next) => {
  try {
    const { q, diet, tags } = req.query;
    if (!q) {
      return sendResponse(res, 200, [], 'Empty query');
    }

    const regex = new RegExp(q, 'i');
    
    const query = {
      visibility: 'public',
      $or: [
        { title: regex },
        { normalizedIngredients: regex }
      ]
    };

    if (diet && DIET_FILTER_MAP[diet]) {
      query.primaryDiet = { $in: DIET_FILTER_MAP[diet] };
    }

    if (tags) {
      const activeTags = tags.split(',');
      if (activeTags.length > 0) {
        query.dietaryTags = { $all: activeTags };
      }
    }

    const recipes = await Recipe.find(query)
    .populate('author', 'username fullName profileImage')
    .limit(20)
    .lean();

    sendResponse(res, 200, recipes, 'Recipes found');
  } catch (error) {
    next(error);
  }
};

module.exports = { searchRecipes };
