import api from './axios';

/**
 * Fetch explore feed with optional cursor and limit
 * @param {string|null} cursor 
 * @param {number} limit 
 */
export const getExplore = async (cursor = null, limit = 10) => {
  const params = { limit };
  if (cursor) {
    params.cursor = cursor;
  }
  
  const response = await api.get('/explore', { params });
  return response.data.data;
};
