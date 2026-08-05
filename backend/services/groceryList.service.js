const { MealPlan, Recipe, GroceryList } = require('../models');
const { normalizeIngredientName } = require('../utils/grocery/ingredientNormalizer');
const { addQuantities, normalizeUnitName, areUnitsCompatible } = require('../utils/grocery/unitConverter');
const { getCategoryForIngredient } = require('../utils/grocery/categorizer');

/**
 * Extracts and aggregates ingredients from a list of recipe IDs.
 * @param {Array<String>} recipeIds 
 * @returns {Array<Object>} Aggregated internal grocery items
 */
const aggregateIngredients = async (recipeIds) => {
  // Fetch all recipes at once
  const recipes = await Recipe.find({ _id: { $in: recipeIds } }).select('title ingredients servings');
  
  const aggregated = new Map(); // key: normalizedName + ":" + normalizedUnit (if incompatible, they stay separate)

  // To count how many times each recipe appears in the meal plan (e.g. Oats Mon + Wed)
  // We can just iterate the recipeIds array and find the corresponding recipe object
  for (const rId of recipeIds) {
    const recipe = recipes.find(r => r._id.toString() === rId.toString());
    if (!recipe || !recipe.ingredients) continue;

    for (const ing of recipe.ingredients) {
      const normName = normalizeIngredientName(ing.ingredientName);
      if (!normName) continue;

      const normUnit = normalizeUnitName(ing.unit);
      
      // Determine the aggregation key. We want to group by name. 
      // But if units are incompatible (e.g., 500g + 1 cup), we can't add them.
      // We will try to find an existing entry with the same name and compatible unit.
      let matchKey = null;
      let isCompatible = false;

      for (const [key, existing] of aggregated.entries()) {
        if (existing.name === normName) {
          if (areUnitsCompatible(existing.unit, normUnit) && existing.quantity !== null && ing.quantity !== null) {
            matchKey = key;
            isCompatible = true;
            break;
          }
        }
      }

      if (isCompatible && matchKey) {
        // Aggregate
        const existing = aggregated.get(matchKey);
        try {
          const added = addQuantities(existing.quantity, existing.unit, ing.quantity, normUnit);
          existing.quantity = added.quantity;
          existing.unit = added.unit;
          if (!existing.sourceRecipes.includes(recipe._id)) {
            existing.sourceRecipes.push(recipe._id);
          }
          if (!existing.originalNames.includes(ing.ingredientName)) {
            existing.originalNames.push(ing.ingredientName);
          }
        } catch (e) {
          // Fallback if addition fails for some unexpected reason
          aggregated.set(`${normName}:${normUnit}:${Math.random()}`, {
            name: normName,
            originalNames: [ing.ingredientName],
            quantity: ing.quantity,
            unit: normUnit,
            category: getCategoryForIngredient(normName),
            sourceRecipes: [recipe._id]
          });
        }
      } else {
        // Create new entry
        const newKey = `${normName}:${normUnit}:${Math.random()}`; // Random ensures we don't accidentally overwrite incompatible same-name items
        aggregated.set(newKey, {
          name: normName,
          originalNames: [ing.ingredientName],
          quantity: ing.quantity, // can be null for "to taste"
          unit: normUnit,
          category: getCategoryForIngredient(normName),
          sourceRecipes: [recipe._id]
        });
      }
    }
  }

  return Array.from(aggregated.values()).map(item => ({
    ...item,
    source: 'meal-plan',
    checked: false
  }));
};

/**
 * Generates or regenerates a grocery list from a user's meal plan for a given week.
 */
const generateGroceryList = async (userId, weekStart) => {
  const mealPlan = await MealPlan.findOne({ user: userId, weekStart });
  
  let recipeIds = [];
  if (mealPlan && mealPlan.meals) {
    mealPlan.meals.forEach(day => {
      if (day.breakfast) recipeIds.push(day.breakfast);
      if (day.lunch) recipeIds.push(day.lunch);
      if (day.dinner) recipeIds.push(day.dinner);
    });
  }

  const generatedItems = await aggregateIngredients(recipeIds);

  // Check if a grocery list already exists to preserve manual items and checked state
  let groceryList = await GroceryList.findOne({ user: userId, weekStart });

  if (!groceryList) {
    // Create new
    let weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 6);

    groceryList = new GroceryList({
      user: userId,
      weekStart,
      weekEnd,
      items: generatedItems,
      lastGeneratedAt: new Date()
    });
  } else {
    // Merge strategy:
    // 1. Keep all manual items.
    // 2. Keep checked state for generated items that still exist.
    const newItems = [];
    
    // Add manual items first
    const manualItems = groceryList.items.filter(item => item.source === 'manual');
    newItems.push(...manualItems);

    // Process newly generated items
    const oldGenerated = groceryList.items.filter(item => item.source === 'meal-plan');
    
    for (const newItem of generatedItems) {
      // Try to find if this item existed previously to preserve its checked state
      // Match by normalized name
      const existing = oldGenerated.find(old => old.name === newItem.name);
      if (existing) {
        newItem.checked = existing.checked;
      }
      newItems.push(newItem);
    }

    groceryList.items = newItems;
    groceryList.lastGeneratedAt = new Date();
  }

  await groceryList.save();
  return groceryList;
};

module.exports = {
  aggregateIngredients,
  generateGroceryList
};
