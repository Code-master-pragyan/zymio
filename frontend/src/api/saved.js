import api from './axios';

export const toggleSaveRecipe = async (postId) => {
  const response = await api.post(`/posts/${postId}/save`);
  return response.data.data;
};

export const getSavedRecipes = async ({ cursor, search, sortBy } = {}) => {
  const params = {};
  if (cursor) params.cursor = cursor;
  if (search) params.search = search;
  if (sortBy) params.sortBy = sortBy;
  
  const response = await api.get('/saved', { params });
  return response.data.data;
};
