const PRIMARY_DIETS = [
  'vegetarian',
  'non_vegetarian',
  'vegan',
  'eggetarian',
  'pescatarian',
  'unclassified'
];

const DIETARY_TAGS = [
  'gluten_free',
  'keto',
  'low_carb',
  'high_protein',
  'dairy_free',
  'nut_free',
  'sugar_free',
  'low_calorie',
  'high_fiber'
];

// If a user filters by key, we also include the values in the array
const DIET_COMPATIBILITY_MAP = {
  vegetarian: ['vegetarian', 'vegan'],
  vegan: ['vegan'],
  // Egg is considered non-veg according to user preference, but eggetarians can eat vegetarian and vegan
  eggetarian: ['eggetarian', 'vegetarian', 'vegan'],
  pescatarian: ['pescatarian', 'vegetarian', 'vegan', 'eggetarian'], // Assuming pescatarians eat fish, veg, egg
  non_vegetarian: ['non_vegetarian', 'vegetarian', 'vegan', 'eggetarian', 'pescatarian'] // Can eat anything
};

// Map used when explicitly filtering for a specific diet.
// If someone searches for "Non-Vegetarian", they specifically want non-vegetarian recipes.
const DIET_FILTER_MAP = {
  vegetarian: ['vegetarian', 'vegan'],
  vegan: ['vegan'],
  eggetarian: ['eggetarian'],
  pescatarian: ['pescatarian'],
  non_vegetarian: ['non_vegetarian']
};

module.exports = {
  PRIMARY_DIETS,
  DIETARY_TAGS,
  DIET_COMPATIBILITY_MAP,
  DIET_FILTER_MAP
};

