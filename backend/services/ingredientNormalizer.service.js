/**
 * Basic ingredient normalizer service.
 * Handles lowercasing, trimming, and simple pluralization.
 */

const normalizeIngredientName = (name) => {
  if (!name || typeof name !== 'string') return '';
  
  let normalized = name.toLowerCase().trim();
  
  // Remove extra spaces
  normalized = normalized.replace(/\s+/g, ' ');

  // Very basic stemming for common cases to avoid full NLP dependency
  // e.g. tomatoes -> tomato, onions -> onion, potatoes -> potato
  
  const rules = [
    { regex: /oes$/, replacement: 'o' }, // tomatoes, potatoes
    { regex: /s$/, replacement: '' }, // onions, carrots (be careful with 's', maybe too broad, but okay for MVP)
  ];

  // Specific exceptions that shouldn't be stemmed if we strip 's'
  const exceptions = new Set([
    'peas', 'beans', 'lentils', 'oats', 'citrus', 'lemongrass', 'couscous', 'molasses'
  ]);

  if (!exceptions.has(normalized)) {
    for (const rule of rules) {
      if (rule.regex.test(normalized)) {
        normalized = normalized.replace(rule.regex, rule.replacement);
        break; // Only apply one rule
      }
    }
  }

  return normalized;
};

const normalizeIngredients = (ingredientsArray) => {
  if (!Array.isArray(ingredientsArray)) return [];
  
  const normalizedList = ingredientsArray
    .map(name => normalizeIngredientName(name))
    .filter(name => name.length > 0);

  // Remove duplicates
  return [...new Set(normalizedList)];
};

module.exports = {
  normalizeIngredientName,
  normalizeIngredients
};
