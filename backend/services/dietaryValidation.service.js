const { PRIMARY_DIETS, DIETARY_TAGS } = require('../utils/dietary.constants');

const NON_VEGAN_INGREDIENTS = [
  'chicken', 'meat', 'beef', 'pork', 'fish', 'egg', 'eggs', 'milk', 'butter', 'cheese', 'paneer', 'honey', 'ghee'
];

const validateDietaryClassification = (primaryDiet, dietaryTags) => {
  if (primaryDiet && !PRIMARY_DIETS.includes(primaryDiet)) {
    return { isValid: false, message: `Invalid primary diet: ${primaryDiet}` };
  }

  if (dietaryTags && Array.isArray(dietaryTags)) {
    const invalidTags = dietaryTags.filter(tag => !DIETARY_TAGS.includes(tag));
    if (invalidTags.length > 0) {
      return { isValid: false, message: `Invalid dietary tags: ${invalidTags.join(', ')}` };
    }
  }

  return { isValid: true };
};

const getIngredientWarnings = (primaryDiet, normalizedIngredients = []) => {
  const warnings = [];

  if (primaryDiet === 'vegan') {
    const conflicting = normalizedIngredients.filter(ing => 
      NON_VEGAN_INGREDIENTS.some(nonVegan => ing.toLowerCase().includes(nonVegan))
    );
    if (conflicting.length > 0) {
      warnings.push(`This recipe contains ingredients that may not be vegan: ${conflicting.join(', ')}`);
    }
  }

  return warnings;
};

module.exports = {
  validateDietaryClassification,
  getIngredientWarnings
};
