const { sendResponse } = require('../utils/response');
const { ApiError } = require('../utils/apiError');
const { normalizeIngredients } = require('../services/ingredientNormalizer.service');
const { getCandidateRecipes } = require('../services/recipeRetrieval.service');
const { rankRecipes } = require('../services/recipeRanking.service');
const { getAiRecommendations } = require('../services/gemini.service');

const getRecipeSuggestions = async (req, res, next) => {
  try {
    const { ingredients } = req.body;
    
    if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
      throw new ApiError(400, 'Please provide an array of ingredients');
    }

    if (ingredients.length > 30) {
      throw new ApiError(400, 'Maximum 30 ingredients allowed');
    }

    // 1. Normalize
    const normalized = normalizeIngredients(ingredients);
    
    if (normalized.length === 0) {
      throw new ApiError(400, 'No valid ingredients provided');
    }

    // 2. Retrieve candidates
    const candidates = await getCandidateRecipes(normalized, 50);

    // 3. Rank candidates
    const ranked = rankRecipes(candidates, normalized);
    
    // We only pass the top matches to Gemini to save tokens (e.g. top 10)
    const topMatches = ranked.slice(0, 10);
    
    // Decide if we need AI fallback suggestions
    const decentMatches = topMatches.filter(r => r.matchData.matchPercentage >= 40);
    const needsAiSuggestions = decentMatches.length < 3;

    // 4. Get Gemini Recommendations
    let aiResponse;
    try {
      aiResponse = await getAiRecommendations(normalized, topMatches, needsAiSuggestions);
    } catch (geminiError) {
      console.warn('Gemini failed, falling back to pure DB results:', geminiError.message);
      // Fallback response without AI
      return sendResponse(res, 200, {
        normalizedIngredients: normalized,
        zymioMatches: topMatches,
        aiSuggestions: [],
        summary: "Here are the best matches we could find from our community."
      }, 'Recommendations retrieved successfully (Fallback)');
    }

    // 5. Hydrate Zymio Recommendations
    const hydratedZymioMatches = aiResponse.zymioRecommendations.map(rec => {
      const match = topMatches.find(t => t._id.toString() === rec.recipeId);
      if (match) {
        return {
          ...match,
          aiReason: rec.reason,
          aiTips: rec.tips
        };
      }
      return null;
    }).filter(Boolean); // Remove nulls if Gemini hallucinated an ID

    // If Gemini returned no valid Zymio matches, default to top DB matches
    const finalZymioMatches = hydratedZymioMatches.length > 0 
      ? hydratedZymioMatches 
      : decentMatches.map(m => ({ ...m, aiReason: 'Good match based on your ingredients.' }));

    sendResponse(res, 200, {
      normalizedIngredients: normalized,
      zymioMatches: finalZymioMatches,
      aiSuggestions: aiResponse.aiSuggestions,
      summary: aiResponse.summary
    }, 'Recommendations retrieved successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getRecipeSuggestions
};
