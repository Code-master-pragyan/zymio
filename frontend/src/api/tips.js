import axios from './axios';

export const createTipOrder = async (postId, amount) => {
  const response = await axios.post('/tips/create-order', { postId, amount });
  return response.data;
};

export const verifyTipPayment = async (paymentData) => {
  const response = await axios.post('/tips/verify', paymentData);
  return response.data;
};
