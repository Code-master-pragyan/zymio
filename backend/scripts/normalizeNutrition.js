const mongoose = require('mongoose');
const Recipe = require('../models/Recipe.model');
require('dotenv').config({ path: __dirname + '/../.env' });

async function runMigration() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Find all recipes
    const recipes = await Recipe.find({});
    let updatedCount = 0;

    for (const recipe of recipes) {
      let changed = false;

      // Handle the strict mapping of nutrition
      // If it exists, but contains 0 values that might be defaults, we could clean them up
      // Or rename carbs -> carbohydrates
      
      const newNutrition = { ...recipe.nutrition?.toObject() };

      if (recipe.nutrition) {
        if ('carbs' in newNutrition) {
          if (newNutrition.carbs !== undefined) {
            newNutrition.carbohydrates = newNutrition.carbs;
          }
          delete newNutrition.carbs;
          changed = true;
        }

        // Only remove 0 if we consider it a leftover default. 
        // We will remove all 0s since users haven't explicitly added them in old UI anyway.
        // If they did, 0 calories is fake.
        const keys = ['calories', 'protein', 'carbohydrates', 'fat', 'fiber', 'sugar', 'sodium'];
        for (const key of keys) {
          if (newNutrition[key] === 0) {
            delete newNutrition[key];
            changed = true;
          }
        }
      }

      if (changed) {
        // use $set and $unset to clean up properly
        const updateObj = {};
        const unsetObj = {};

        if ('carbs' in (recipe.nutrition?.toObject() || {})) {
            unsetObj['nutrition.carbs'] = 1;
        }

        const keys = ['calories', 'protein', 'carbohydrates', 'fat', 'fiber', 'sugar', 'sodium'];
        for (const key of keys) {
          if (newNutrition[key] !== undefined) {
            updateObj[`nutrition.${key}`] = newNutrition[key];
          } else {
            unsetObj[`nutrition.${key}`] = 1;
          }
        }

        const modifier = {};
        if (Object.keys(updateObj).length > 0) modifier.$set = updateObj;
        if (Object.keys(unsetObj).length > 0) modifier.$unset = unsetObj;

        if (Object.keys(modifier).length > 0) {
            await Recipe.updateOne({ _id: recipe._id }, modifier);
            updatedCount++;
        }
      }
    }

    console.log(`Migration completed. Updated ${updatedCount} recipes.`);
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

runMigration();
