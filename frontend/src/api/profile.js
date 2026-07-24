import api from './axios';

export const getCurrentProfile = async () => {
  const response = await api.get('/profile/me');
  return response.data.data; // api.get returns { data: { success, data, message } }
};

export const getProfile = async (username) => {
  const response = await api.get(`/profile/${username}`);
  return response.data.data;
};

export const updateProfile = async (profileData) => {
  const response = await api.put('/profile/me', profileData);
  return response.data.data;
};
