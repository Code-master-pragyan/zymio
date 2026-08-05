import api from './axios';

export const getWeekMealPlan = async (dateStr) => {
  const response = await api.get(`/meals/week?date=${dateStr}`);
  return response.data.data;
};

export const assignMeal = async (dateStr, mealType, recipeId) => {
  const response = await api.put('/meals', {
    date: dateStr,
    mealType,
    recipeId
  });
  return response.data.data;
};

export const removeMeal = async (dateStr, mealType) => {
  const response = await api.delete('/meals', {
    data: {
      date: dateStr,
      mealType
    }
  });
  return response.data.data;
};
