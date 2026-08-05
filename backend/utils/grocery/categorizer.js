/**
 * Maps ingredients to common shopping categories.
 */

const CATEGORY_MAP = {
  // Vegetables & Fruits
  'onion': 'Vegetables & Fruits',
  'tomato': 'Vegetables & Fruits',
  'potato': 'Vegetables & Fruits',
  'carrot': 'Vegetables & Fruits',
  'garlic': 'Vegetables & Fruits',
  'ginger': 'Vegetables & Fruits',
  'lemon': 'Vegetables & Fruits',
  'lime': 'Vegetables & Fruits',
  'chili': 'Vegetables & Fruits',
  'pepper': 'Vegetables & Fruits',
  'spinach': 'Vegetables & Fruits',
  'apple': 'Vegetables & Fruits',
  'banana': 'Vegetables & Fruits',
  'capsicum': 'Vegetables & Fruits',
  'bell pepper': 'Vegetables & Fruits',
  'cabbage': 'Vegetables & Fruits',
  'cauliflower': 'Vegetables & Fruits',
  'broccoli': 'Vegetables & Fruits',
  'mushroom': 'Vegetables & Fruits',

  // Dairy & Eggs
  'milk': 'Dairy & Eggs',
  'paneer': 'Dairy & Eggs',
  'cheese': 'Dairy & Eggs',
  'butter': 'Dairy & Eggs',
  'ghee': 'Dairy & Eggs',
  'cream': 'Dairy & Eggs',
  'yogurt': 'Dairy & Eggs',
  'curd': 'Dairy & Eggs',
  'egg': 'Dairy & Eggs',

  // Grains & Cereals
  'rice': 'Grains & Cereals',
  'wheat': 'Grains & Cereals',
  'flour': 'Grains & Cereals',
  'maida': 'Grains & Cereals',
  'oats': 'Grains & Cereals',
  'pasta': 'Grains & Cereals',
  'noodle': 'Grains & Cereals',
  'bread': 'Grains & Cereals',

  // Spices & Seasonings
  'salt': 'Spices & Seasonings',
  'sugar': 'Spices & Seasonings',
  'turmeric': 'Spices & Seasonings',
  'cumin': 'Spices & Seasonings',
  'coriander': 'Spices & Seasonings',
  'garam masala': 'Spices & Seasonings',
  'cardamom': 'Spices & Seasonings',
  'cinnamon': 'Spices & Seasonings',
  'clove': 'Spices & Seasonings',
  'black pepper': 'Spices & Seasonings',
  'mustard seed': 'Spices & Seasonings',

  // Protein (Meat, lentils, etc)
  'chicken': 'Protein',
  'mutton': 'Protein',
  'fish': 'Protein',
  'pork': 'Protein',
  'beef': 'Protein',
  'tofu': 'Protein',
  'dal': 'Protein',
  'lentil': 'Protein',
  'chickpea': 'Protein',
  'kidney bean': 'Protein',
  'soya': 'Protein',

  // Oils & Condiments
  'oil': 'Oils & Condiments',
  'olive oil': 'Oils & Condiments',
  'sunflower oil': 'Oils & Condiments',
  'mustard oil': 'Oils & Condiments',
  'soy sauce': 'Oils & Condiments',
  'vinegar': 'Oils & Condiments',
  'ketchup': 'Oils & Condiments',
  'mayonnaise': 'Oils & Condiments',
};

/**
 * Given a normalized ingredient name, returns its category.
 */
const getCategoryForIngredient = (ingredientName) => {
  if (!ingredientName) return 'Other';
  
  // Try exact match
  if (CATEGORY_MAP[ingredientName]) {
    return CATEGORY_MAP[ingredientName];
  }

  // Try partial match (e.g., "red onion" -> "onion" -> "Vegetables & Fruits")
  for (const [key, category] of Object.entries(CATEGORY_MAP)) {
    if (ingredientName.includes(key)) {
      return category;
    }
  }

  return 'Other';
};

module.exports = {
  getCategoryForIngredient,
  CATEGORIES: [
    'Vegetables & Fruits',
    'Dairy & Eggs',
    'Grains & Cereals',
    'Spices & Seasonings',
    'Protein',
    'Oils & Condiments',
    'Bakery',
    'Beverages',
    'Other'
  ]
};
