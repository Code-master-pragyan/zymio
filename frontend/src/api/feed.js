import api from './axios';

export const getFeed = async (cursor, limit = 10) => {
  const params = { limit };
  if (cursor) {
    params.cursor = cursor;
  }
  
  const response = await api.get('/feed', { params });
  return response.data.data;
};
