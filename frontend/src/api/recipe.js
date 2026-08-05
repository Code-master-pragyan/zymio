import api from './axios';

export const createRecipe = async (recipeData) => {
  const response = await api.post('/recipes', recipeData);
  return response.data.data;
};

export const getRecipe = async (id) => {
  const response = await api.get(`/recipes/${id}`);
  return response.data.data;
};

export const updateRecipe = async (id, recipeData) => {
  const response = await api.put(`/recipes/${id}`, recipeData);
  return response.data.data;
};

export const deleteRecipe = async (id) => {
  const response = await api.delete(`/recipes/${id}`);
  return response.data.data;
};

export const getUserRecipes = async (username) => {
  const response = await api.get(`/recipes/user/${username}`);
  return response.data.data;
};

export const searchRecipes = async (query, diet = '', tags = '') => {
  const params = { q: query };
  if (diet) params.diet = diet;
  if (tags) params.tags = tags;
  const response = await api.get('/search/recipes', { params });
  return response.data.data;
};
