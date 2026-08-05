const { sendResponse } = require('../utils/response');
const MealPlan = require('../models/MealPlan.model');

// Helper to get Monday 00:00 UTC for any given date string YYYY-MM-DD
const getMondayUTC = (dateString) => {
  const d = new Date(`${dateString}T00:00:00.000Z`);
  const day = d.getUTCDay();
  const diff = d.getUTCDate() - day + (day === 0 ? -6 : 1);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), diff));
};

const getDayUTC = (dateString) => {
  return new Date(`${dateString}T00:00:00.000Z`);
};

// GET /api/meals/week?date=YYYY-MM-DD
const getMealPlan = async (req, res) => {
  try {
    const { date } = req.query;
    if (!date) return sendResponse(res, 400, null, 'Date is required');

    const weekStart = getMondayUTC(date);
    const populateConfig = {
      select: 'title recipeImage author prepTime cookTime',
      populate: { path: 'author', select: 'username fullName profileImage' }
    };

    let mealPlan = await MealPlan.findOne({ user: req.user._id, weekStart })
      .populate({ path: 'meals.breakfast', ...populateConfig })
      .populate({ path: 'meals.lunch', ...populateConfig })
      .populate({ path: 'meals.dinner', ...populateConfig });

    if (!mealPlan) {
      mealPlan = { weekStart, meals: [] };
    }

    sendResponse(res, 200, mealPlan, 'Meal plan fetched successfully');
  } catch (error) {
    console.error('getMealPlan Error:', error);
    sendResponse(res, 500, null, 'Server error');
  }
};

// PUT /api/meals
const updateMealSlot = async (req, res) => {
  try {
    const { date, mealType, recipeId } = req.body;
    if (!date || !mealType || !recipeId) {
      return sendResponse(res, 400, null, 'Missing required fields');
    }

    if (!['breakfast', 'lunch', 'dinner'].includes(mealType)) {
      return sendResponse(res, 400, null, 'Invalid meal type');
    }

    const weekStart = getMondayUTC(date);
    const targetDate = getDayUTC(date);

    let mealPlan = await MealPlan.findOne({ user: req.user._id, weekStart });
    
    if (!mealPlan) {
      mealPlan = new MealPlan({ user: req.user._id, weekStart, meals: [] });
    }

    const dayIndex = mealPlan.meals.findIndex(m => m.date.getTime() === targetDate.getTime());

    if (dayIndex >= 0) {
      mealPlan.meals[dayIndex][mealType] = recipeId;
    } else {
      const newDay = { date: targetDate };
      newDay[mealType] = recipeId;
      mealPlan.meals.push(newDay);
    }

    await mealPlan.save();
    sendResponse(res, 200, mealPlan, 'Meal slot updated successfully');
  } catch (error) {
    console.error('updateMealSlot Error:', error);
    sendResponse(res, 500, null, 'Server error');
  }
};

// DELETE /api/meals
const removeMealSlot = async (req, res) => {
  try {
    const { date, mealType } = req.body;
    if (!date || !mealType) {
      return sendResponse(res, 400, null, 'Missing required fields');
    }

    const weekStart = getMondayUTC(date);
    const targetDate = getDayUTC(date);

    let mealPlan = await MealPlan.findOne({ user: req.user._id, weekStart });
    
    if (!mealPlan) {
      return sendResponse(res, 404, null, 'Meal plan not found');
    }

    const dayIndex = mealPlan.meals.findIndex(m => m.date.getTime() === targetDate.getTime());

    if (dayIndex >= 0) {
      mealPlan.meals[dayIndex][mealType] = null;
      await mealPlan.save();
    }

    sendResponse(res, 200, mealPlan, 'Meal slot removed successfully');
  } catch (error) {
    console.error('removeMealSlot Error:', error);
    sendResponse(res, 500, null, 'Server error');
  }
};

module.exports = {
  getMealPlan,
  updateMealSlot,
  removeMealSlot
};
