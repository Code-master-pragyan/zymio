const { GoogleGenAI, Type } = require('@google/genai');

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

// Define the response schema using standard JSON schema format for Google Gen AI SDK
const responseSchema = {
  type: "object",
  properties: {
    summary: { 
      type: "string", 
      description: "A friendly introductory sentence about what they can cook." 
    },
    zymioRecommendations: {
      type: "array",
      items: {
        type: "object",
        properties: {
          recipeId: { type: "string", description: "The exact ID from the provided Zymio list" },
          reason: { type: "string", description: "Why this is a good choice based on their ingredients" },
          tips: {
            type: "array",
            items: { type: "string" }
          }
        },
        required: ["recipeId", "reason", "tips"]
      }
    },
    aiSuggestions: {
      type: "array",
      items: {
        type: "object",
        properties: {
          title: { type: "string" },
          description: { type: "string" },
          ingredientsUsed: {
            type: "array",
            items: { type: "string" }
          },
          additionalIngredients: {
            type: "array",
            items: { type: "string" }
          },
          instructions: {
            type: "array",
            items: { type: "string" }
          },
          estimatedTime: { type: "string" },
          difficulty: { type: "string" }
        },
        required: ["title", "description", "ingredientsUsed", "additionalIngredients", "instructions", "estimatedTime", "difficulty"]
      }
    }
  },
  required: ["summary", "zymioRecommendations", "aiSuggestions"]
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
Your task is to analyze the Zymio recipes and the user's ingredients and return a structured response.

CRITICAL RULES:
1. DO NOT invent Zymio recipe IDs, authors, or metadata.
2. If you recommend a Zymio recipe, use ONLY the exact "ID" provided in the AVAILABLE ZYMIO RECIPES list above.
3. ${needsAiSuggestions ? 'The user did not find enough strong Zymio matches. Please generate 2-3 creative AI recipe suggestions using their ingredients.' : 'You do not need to generate AI suggestions, just recommend from Zymio.'}
`;

  try {
    const response = await client.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: promptContext,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7,
      }
    });

    let resultText = response.text;
    
    // Safety check just in case, though structure output enforces valid JSON
    let parsed;
    try {
      parsed = JSON.parse(resultText);
    } catch (parseError) {
      console.error('Failed to parse Gemini structured output. Raw text was:', resultText);
      throw new Error('Invalid Gemini recommendation response');
    }
    
    // Minimal validation to guarantee we return arrays as expected by the controller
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
