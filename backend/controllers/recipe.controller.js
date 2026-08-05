const { Recipe, User, Follow } = require('../models');
const { ApiError } = require('../utils/apiError');
const { sendResponse } = require('../utils/response');
const { getIO } = require('../socket/socket');
const jwt = require('jsonwebtoken');
const { normalizeIngredientName, normalizeIngredients } = require('../services/ingredientNormalizer.service');
const { validateDietaryClassification, getIngredientWarnings } = require('../services/dietaryValidation.service');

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
    const { title, description, ingredients, steps, cookTime, prepTime, servings, visibility, recipeImage, thought, media, primaryDiet, dietaryTags, nutrition } = req.body;

    if (!title || !ingredients?.length || !steps?.length) {
      throw new ApiError(400, 'Title, ingredients, and steps are required');
    }

    const processedIngredients = ingredients.map(ing => ({
      ...ing,
      normalizedName: normalizeIngredientName(ing.ingredientName)
    }));
    const normalizedIngredientsList = normalizeIngredients(ingredients.map(ing => ing.ingredientName));

    const dietaryValidation = validateDietaryClassification(primaryDiet, dietaryTags);
    if (!dietaryValidation.isValid) {
      throw new ApiError(400, dietaryValidation.message);
    }

    let sanitizedNutrition = undefined;
    if (nutrition && typeof nutrition === 'object') {
      sanitizedNutrition = {};
      const keys = ['calories', 'protein', 'carbohydrates', 'fat', 'fiber', 'sugar', 'sodium'];
      for (const key of keys) {
        if (nutrition[key] !== undefined && nutrition[key] !== null && nutrition[key] !== '') {
          const val = Number(nutrition[key]);
          if (!isNaN(val) && val >= 0) {
            sanitizedNutrition[key] = val;
          }
        }
      }
    }

    const newRecipe = await Recipe.create({
      author: req.user._id,
      title,
      description: description || '',
      ingredients: processedIngredients,
      normalizedIngredients: normalizedIngredientsList,
      steps,
      cookTime: cookTime || 0,
      prepTime: prepTime || 0,
      servings: servings || 1,
      visibility: visibility || 'public',
      recipeImage: recipeImage || '',
      thought: thought || '',
      media: media || [],
      primaryDiet: primaryDiet || 'unclassified',
      dietaryTags: dietaryTags || [],
      ...(sanitizedNutrition && { nutrition: sanitizedNutrition })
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

    const updateData = { ...req.body };
    if (updateData.ingredients && Array.isArray(updateData.ingredients)) {
      updateData.ingredients = updateData.ingredients.map(ing => ({
        ...ing,
        normalizedName: normalizeIngredientName(ing.ingredientName)
      }));
      updateData.normalizedIngredients = normalizeIngredients(updateData.ingredients.map(ing => ing.ingredientName));
    }

    if (updateData.nutrition && typeof updateData.nutrition === 'object') {
      const sanitizedNutrition = {};
      const keys = ['calories', 'protein', 'carbohydrates', 'fat', 'fiber', 'sugar', 'sodium'];
      for (const key of keys) {
        if (updateData.nutrition[key] !== undefined && updateData.nutrition[key] !== null && updateData.nutrition[key] !== '') {
          const val = Number(updateData.nutrition[key]);
          if (!isNaN(val) && val >= 0) {
            sanitizedNutrition[key] = val;
          }
        }
      }
      updateData.nutrition = sanitizedNutrition;
    }

    const updatedRecipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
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

    // Clean up cloudinary media
    const { deleteFile } = require('../services/cloudinary.service');
    if (recipe.media && recipe.media.length > 0) {
      for (const m of recipe.media) {
        if (m.publicId) {
          await deleteFile(m.publicId);
        }
      }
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

const shareRecipePreview = async (req, res, next) => {
  try {
    const { id } = req.params;
    const recipe = await Recipe.findById(id).populate('author', 'username fullName').lean();
    
    if (!recipe) {
      return res.status(404).send('<h1>Recipe Not Found</h1><p>The recipe you are looking for does not exist or has been removed.</p>');
    }

    const title = recipe.title || 'Zymio Recipe';
    const description = recipe.thought || recipe.description || `Check out this delicious recipe by ${recipe.author?.fullName || recipe.author?.username || 'Zymio'}`;
    const authorName = recipe.author?.fullName || recipe.author?.username || 'Zymio User';
    
    // Use the first media item as the preview image, or fallback to the recipe image
    let imageUrl = recipe.recipeImage;
    let isVideo = false;

    if (recipe.media && recipe.media.length > 0) {
      const firstMedia = recipe.media[0];
      if (firstMedia.type === 'video') {
        // Cloudinary videos can have .jpg extension to get thumbnail
        imageUrl = firstMedia.url.replace(/\.(mp4|mov|webm)$/i, '.jpg');
        isVideo = true;
      } else {
        imageUrl = firstMedia.url;
      }
    }

    const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
    const postUrl = `${clientUrl}/recipes/${id}`;

    const html = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>${title} | Zymio</title>
          
          <meta name="description" content="${description}" />
          <meta name="author" content="${authorName}" />

          <!-- Open Graph / Facebook -->
          <meta property="og:type" content="article" />
          <meta property="og:url" content="${postUrl}" />
          <meta property="og:title" content="${title}" />
          <meta property="og:description" content="${description}" />
          ${imageUrl ? `<meta property="og:image" content="${imageUrl}" />` : ''}

          <!-- Twitter -->
          <meta property="twitter:card" content="${isVideo ? 'player' : 'summary_large_image'}" />
          <meta property="twitter:url" content="${postUrl}" />
          <meta property="twitter:title" content="${title}" />
          <meta property="twitter:description" content="${description}" />
          ${imageUrl ? `<meta property="twitter:image" content="${imageUrl}" />` : ''}

          <!-- Instant Redirect -->
          <meta http-equiv="refresh" content="0; url=${postUrl}" />
          
          <script>
            // Fallback JS redirect
            window.location.href = "${postUrl}";
          </script>
      </head>
      <body>
          <p>Redirecting to Zymio...</p>
          <a href="${postUrl}">Click here if you are not redirected automatically</a>
      </body>
      </html>
    `;

    res.setHeader('Content-Type', 'text/html');
    return res.status(200).send(html);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createRecipe,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
  getUserRecipes,
  shareRecipePreview
};
