const { GoogleGenAI } = require('@google/genai');

let aiClient = null;

const getClient = () => {
  if (!aiClient) {
    if (!process.env.GEMINI_API_KEY) {
      console.warn('GEMINI_API_KEY is not set. Gemini features will be disabled.');
      return null;
    }
    aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return aiClient;
};

/**
 * Gets intelligent recommendations and suggestions from Gemini.
 * @param {Array} userIngredients - User's normalized ingredients
 * @param {Array} zymioCandidates - Ranked Zymio recipe candidates
 * @param {boolean} needsAiSuggestions - Whether we need AI fallback suggestions
 */
const getAiRecommendations = async (userIngredients, zymioCandidates, needsAiSuggestions) => {
  const client = getClient();
  
  if (!client) {
    throw new Error('Gemini API is not configured');
  }

  const promptContext = `
USER INGREDIENTS:
${userIngredients.join(', ')}

AVAILABLE ZYMIO RECIPES:
${zymioCandidates.map(r => `
ID: ${r._id}
Title: ${r.title}
Ingredients: ${r.ingredients.map(i => i.ingredientName).join(', ')}
Matched: ${r.matchData.matchedIngredients.join(', ')}
Missing: ${r.matchData.missingIngredients.join(', ')}
Match Percentage: ${r.matchData.matchPercentage}%
`).join('\n')}

INSTRUCTIONS:
You are an expert chef AI for the Zymio platform.
Your task is to analyze the Zymio recipes and the user's ingredients.
You must return a raw JSON object (without markdown code blocks) matching the exact schema below.

CRITICAL RULES:
1. DO NOT invent Zymio recipe IDs, authors, or metadata.
2. If you recommend a Zymio recipe, use ONLY the exact "ID" provided in the AVAILABLE ZYMIO RECIPES list above.
3. ${needsAiSuggestions ? 'The user did not find enough strong Zymio matches. Please generate 2-3 creative AI recipe suggestions using their ingredients.' : 'You do not need to generate AI suggestions, just recommend from Zymio.'}

SCHEMA:
{
  "summary": "A friendly introductory sentence about what they can cook.",
  "zymioRecommendations": [
    {
      "recipeId": "The exact ID from the list",
      "reason": "Why this is a good choice based on their ingredients",
      "tips": ["Tip 1", "Tip 2"]
    }
  ],
  "aiSuggestions": [
    {
      "title": "Recipe Name",
      "description": "Short description",
      "ingredientsUsed": ["ingredient 1"],
      "additionalIngredients": ["ingredient 2"],
      "instructions": ["Step 1", "Step 2"],
      "estimatedTime": "e.g., 20 mins",
      "difficulty": "Easy/Medium/Hard"
    }
  ]
}
`;

  try {
    const response = await client.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: promptContext,
      config: {
        responseMimeType: "application/json",
        temperature: 0.7,
      }
    });

    let resultText = response.text;
    
    // Strip potential markdown formatting (```json ... ```)
    resultText = resultText.replace(/^```(?:json)?/im, '').replace(/```$/im, '').trim();

    let parsed;
    try {
      parsed = JSON.parse(resultText);
    } catch (parseError) {
      console.error('Failed to parse Gemini output. Raw text was:', resultText);
      throw parseError;
    }
    
    // Ensure the basic structure exists even if Gemini hallucinates slightly
    return {
      summary: parsed.summary || 'Here are some ideas for you!',
      zymioRecommendations: Array.isArray(parsed.zymioRecommendations) ? parsed.zymioRecommendations : [],
      aiSuggestions: Array.isArray(parsed.aiSuggestions) ? parsed.aiSuggestions : []
    };
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error('Failed to get AI recommendations');
  }
};

module.exports = {
  getAiRecommendations
};
