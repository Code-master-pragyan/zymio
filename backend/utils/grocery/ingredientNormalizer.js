/**
 * Normalizes ingredient names to a standard format for comparison and aggregation.
 * @param {string} name Raw ingredient name
 * @returns {string} Normalized name
 */
const normalizeIngredientName = (name) => {
  if (!name) return '';

  let normalized = name.toLowerCase().trim();

  // Remove multiple spaces
  normalized = normalized.replace(/\s+/g, ' ');

  // Very basic plural normalization (English only)
  // We want to be careful not to break words like "asparagus" or "lemongrass"
  // This is a minimal, safe dictionary approach for common ingredients
  
  const pluralsMap = {
    'onions': 'onion',
    'tomatoes': 'tomato',
    'potatoes': 'potato',
    'carrots': 'carrot',
    'eggs': 'egg',
    'apples': 'apple',
    'bananas': 'banana',
    'chilies': 'chili',
    'chillies': 'chili',
    'peppers': 'pepper',
    'cloves': 'clove',
    'lemons': 'lemon',
    'limes': 'lime',
    'leaves': 'leaf'
  };

  // If the exact word is in our plural map, replace it
  if (pluralsMap[normalized]) {
    return pluralsMap[normalized];
  }

  // Handle plural mapping for multi-word ingredients (e.g., "red onions" -> "red onion")
  for (const [plural, singular] of Object.entries(pluralsMap)) {
    if (normalized.endsWith(` ${plural}`)) {
      return normalized.replace(new RegExp(` ${plural}$`), ` ${singular}`);
    }
  }

  return normalized;
};

module.exports = {
  normalizeIngredientName
};
