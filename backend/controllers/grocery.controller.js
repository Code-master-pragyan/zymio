const { GroceryList, MealPlan } = require('../models');
const { generateGroceryList } = require('../services/groceryList.service');
const { ApiError } = require('../utils/apiError');
const { sendResponse } = require('../utils/response');

const getGroceryList = async (req, res, next) => {
  try {
    const { weekStart } = req.query;
    if (!weekStart) {
      throw new ApiError(400, 'weekStart query parameter is required');
    }

    const parsedDate = new Date(weekStart);
    let list = await GroceryList.findOne({ user: req.user._id, weekStart: parsedDate });
    
    // Check if meal plan is updated after list was generated
    let isOutdated = false;
    if (list) {
      const mealPlan = await MealPlan.findOne({ user: req.user._id, weekStart: parsedDate });
      if (mealPlan && mealPlan.updatedAt > list.lastGeneratedAt) {
        isOutdated = true;
      }
    }

    sendResponse(res, 200, { list, isOutdated }, 'Grocery list retrieved successfully');
  } catch (error) {
    next(error);
  }
};

const generateList = async (req, res, next) => {
  try {
    const { weekStart } = req.body;
    if (!weekStart) {
      throw new ApiError(400, 'weekStart is required');
    }

    const parsedDate = new Date(weekStart);
    const list = await generateGroceryList(req.user._id, parsedDate);

    sendResponse(res, 200, { list, isOutdated: false }, 'Grocery list generated successfully');
  } catch (error) {
    next(error);
  }
};

const toggleItem = async (req, res, next) => {
  try {
    const { itemId } = req.params;
    const { checked } = req.body;

    const list = await GroceryList.findOneAndUpdate(
      { user: req.user._id, 'items._id': itemId },
      { $set: { 'items.$.checked': checked } },
      { new: true }
    );

    if (!list) {
      throw new ApiError(404, 'Grocery list or item not found');
    }

    sendResponse(res, 200, { list }, 'Item toggled successfully');
  } catch (error) {
    next(error);
  }
};

const addManualItem = async (req, res, next) => {
  try {
    const { weekStart, name, quantity, unit, category } = req.body;
    if (!weekStart || !name) {
      throw new ApiError(400, 'weekStart and name are required');
    }

    const parsedDate = new Date(weekStart);
    
    const newItem = {
      name,
      originalNames: [name],
      quantity: quantity || null,
      unit: unit || '',
      category: category || 'Other',
      checked: false,
      source: 'manual'
    };

    // If list doesn't exist, we should ideally ask them to generate first or create empty.
    // We'll create empty if not exists.
    let list = await GroceryList.findOne({ user: req.user._id, weekStart: parsedDate });
    
    if (!list) {
      const weekEnd = new Date(parsedDate);
      weekEnd.setDate(weekEnd.getDate() + 6);
      list = new GroceryList({
        user: req.user._id,
        weekStart: parsedDate,
        weekEnd,
        items: [newItem],
        lastGeneratedAt: new Date(0) // 1970, means it's strictly manual so far
      });
    } else {
      list.items.push(newItem);
    }

    await list.save();
    sendResponse(res, 200, { list }, 'Item added successfully');
  } catch (error) {
    next(error);
  }
};

const deleteItem = async (req, res, next) => {
  try {
    const { itemId } = req.params;

    const list = await GroceryList.findOneAndUpdate(
      { user: req.user._id, 'items._id': itemId },
      { $pull: { items: { _id: itemId } } },
      { new: true }
    );

    if (!list) {
      throw new ApiError(404, 'Grocery list or item not found');
    }

    sendResponse(res, 200, { list }, 'Item deleted successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getGroceryList,
  generateList,
  toggleItem,
  addManualItem,
  deleteItem
};
