import api from './axios';

export const searchUsers = async (query) => {
  const response = await api.get('/users/search', { params: { q: query } });
  return response.data.data;
};

export const toggleFollowUser = async (userId) => {
  const response = await api.post(`/users/${userId}/follow`);
  return response.data.data;
};

export const getFollowStatus = async (userId) => {
  const response = await api.get(`/users/${userId}/follow-status`);
  return response.data.data;
};

export const getFollowers = async (userId) => {
  const response = await api.get(`/users/${userId}/followers`);
  return response.data.data;
};

export const getFollowing = async (userId) => {
  const response = await api.get(`/users/${userId}/following`);
  return response.data.data;
};

export const getSuggestedUsers = async () => {
  const response = await api.get('/users/suggested');
  return response.data.data;
};
