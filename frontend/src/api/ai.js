import api from './axios';

export const getRecipeSuggestions = async (ingredients) => {
  const response = await api.post('/ai/recipe-suggestions', { ingredients });
  return response.data.data;
};
