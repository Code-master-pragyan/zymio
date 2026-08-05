const Recipe = require('../models/Recipe.model');

/**
 * Retrieves candidate recipes from MongoDB that share at least one
 * ingredient with the user's provided ingredients.
 *
 * @param {string[]} userNormalizedIngredients - Array of normalized ingredient strings
 * @param {number} limit - Maximum number of candidates to retrieve
 * @returns {Promise<Array>} List of raw recipe documents
 */
const getCandidateRecipes = async (userNormalizedIngredients, limit = 50) => {
  if (!userNormalizedIngredients || userNormalizedIngredients.length === 0) {
    return [];
  }

  // Retrieve recipes that match AT LEAST ONE of the user's ingredients
  // We only look at public & published recipes
  const candidates = await Recipe.find({
    normalizedIngredients: { $in: userNormalizedIngredients },
    visibility: 'public',
    status: 'published'
  })
    .populate('author', 'username fullName profileImage')
    .lean()
    .limit(limit)
    .exec();

  return candidates;
};

module.exports = {
  getCandidateRecipes
};
