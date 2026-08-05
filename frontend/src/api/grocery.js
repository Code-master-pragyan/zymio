import api from './axios';

export const getGroceryList = async (weekStart) => {
  const response = await api.get(`/grocery`, { params: { weekStart } });
  return response.data;
};

export const generateGroceryList = async (weekStart) => {
  const response = await api.post(`/grocery/generate`, { weekStart });
  return response.data;
};

export const refreshGroceryList = async (weekStart) => {
  const response = await api.post(`/grocery/refresh`, { weekStart });
  return response.data;
};

export const toggleGroceryItem = async (itemId, checked) => {
  const response = await api.patch(`/grocery/item/${itemId}`, { checked });
  return response.data;
};

export const addManualGroceryItem = async (itemData) => {
  const response = await api.post(`/grocery/item`, itemData);
  return response.data;
};

export const deleteGroceryItem = async (itemId) => {
  const response = await api.delete(`/grocery/item/${itemId}`);
  return response.data;
};
