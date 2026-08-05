require('dotenv').config({ path: __dirname + '/../.env' });
const mongoose = require('mongoose');
const Recipe = require('../models/Recipe.model');
const { normalizeIngredientName, normalizeIngredients } = require('../services/ingredientNormalizer.service');

const normalizeExistingRecipes = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected.');

    const recipes = await Recipe.find({});
    console.log(`Found ${recipes.length} recipes to process.`);

    let updatedCount = 0;

    for (const recipe of recipes) {
      let modified = false;

      // Update ingredients
      if (recipe.ingredients && recipe.ingredients.length > 0) {
        recipe.ingredients.forEach(ing => {
          const norm = normalizeIngredientName(ing.ingredientName);
          if (ing.normalizedName !== norm) {
            ing.normalizedName = norm;
            modified = true;
          }
        });

        const newNormList = normalizeIngredients(recipe.ingredients.map(i => i.ingredientName));
        
        // Check if normalizedIngredients changed
        if (JSON.stringify(recipe.normalizedIngredients) !== JSON.stringify(newNormList)) {
          recipe.normalizedIngredients = newNormList;
          modified = true;
        }
      } else {
        if (recipe.normalizedIngredients && recipe.normalizedIngredients.length > 0) {
           recipe.normalizedIngredients = [];
           modified = true;
        }
      }

      if (modified) {
        await recipe.save();
        updatedCount++;
      }
    }

    console.log(`Finished processing. Updated ${updatedCount} recipes.`);
  } catch (error) {
    console.error('Error migrating recipes:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB.');
    process.exit(0);
  }
};

normalizeExistingRecipes();
