/**
 * Generates the canonical backend share URL for a given recipe ID.
 * This URL provides Open Graph HTML for social previews and automatically
 * redirects human users to the frontend recipe page.
 */
export const getRecipeShareUrl = (recipeId) => {
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  return `${apiUrl}/share/recipe/${recipeId}`;
};

/**
 * Builds standard share data payload used for Web Share API and Social Links.
 */
export const buildRecipeShareData = (recipe) => {
  if (!recipe || !recipe._id) return null;

  const url = getRecipeShareUrl(recipe._id);
  const authorName = recipe.author?.fullName || recipe.author?.username || 'Zymio User';
  const title = recipe.title || 'Zymio Recipe';
  const text = `Check out this delicious ${title} recipe by ${authorName} on Zymio! 🍽️`;

  return { title, text, url };
};
