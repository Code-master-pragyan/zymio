/**
 * Ranks candidate recipes based on how well they match the user's ingredients.
 *
 * @param {Array} recipes - Candidate recipes from DB
 * @param {Array} userNormalizedIngredients - Array of normalized strings
 * @returns {Array} Ranked and annotated recipes
 */
const rankRecipes = (recipes, userNormalizedIngredients) => {
  const userIngredientsSet = new Set(userNormalizedIngredients);

  const scoredRecipes = recipes.map(recipe => {
    const requiredIngredients = recipe.ingredients.filter(ing => !ing.optional);
    const totalRequired = requiredIngredients.length;

    const matched = [];
    const missing = [];

    // Analyze each required ingredient
    requiredIngredients.forEach(ing => {
      // Use normalizedName if available, else fallback
      const normName = ing.normalizedName || (ing.ingredientName ? ing.ingredientName.toLowerCase().trim() : '');
      
      if (userIngredientsSet.has(normName)) {
        matched.push(ing.ingredientName);
      } else {
        missing.push(ing.ingredientName);
      }
    });

    const matchPercentage = totalRequired > 0 
      ? Math.round((matched.length / totalRequired) * 100) 
      : 100; // If a recipe has 0 required ingredients (unlikely), it's a 100% match

    return {
      ...recipe,
      matchData: {
        matchedIngredients: matched,
        missingIngredients: missing,
        totalRequiredIngredients: totalRequired,
        matchPercentage
      }
    };
  });

  // Sort by matchPercentage descending, then by fewest missing ingredients ascending
  scoredRecipes.sort((a, b) => {
    if (b.matchData.matchPercentage !== a.matchData.matchPercentage) {
      return b.matchData.matchPercentage - a.matchData.matchPercentage;
    }
    return a.matchData.missingIngredients.length - b.matchData.missingIngredients.length;
  });

  return scoredRecipes;
};

module.exports = {
  rankRecipes
};
