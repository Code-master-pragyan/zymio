import axios from './axios';

export const getEarningsProfile = async () => {
  const response = await axios.get('/earnings/profile');
  return response.data;
};

export const updateEarningsProfile = async (data) => {
  const response = await axios.post('/earnings/profile', data);
  return response.data;
};

export const getEarningsSummary = async () => {
  const response = await axios.get('/earnings/summary');
  return response.data;
};

export const getEarningsByRecipe = async () => {
  const response = await axios.get('/earnings/recipes');
  return response.data;
};

export const getTipHistory = async (params = {}) => {
  const response = await axios.get('/earnings/history', { params });
  return response.data;
};
