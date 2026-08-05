import api from './axios';

export const getFeed = async (cursor, limit = 10, diet = '', tags = '') => {
  const params = { limit };
  if (cursor) {
    params.cursor = cursor;
  }
  if (diet) {
    params.diet = diet;
  }
  if (tags) {
    params.tags = tags;
  }
  
  const response = await api.get('/feed', { params });
  return response.data.data;
};
