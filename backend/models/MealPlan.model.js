const mongoose = require('mongoose');

const mealDaySchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true
    },
    breakfast: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Recipe',
      default: null
    },
    lunch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Recipe',
      default: null
    },
    dinner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Recipe',
      default: null
    }
  },
  { _id: false }
);

const mealPlanSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    weekStart: {
      type: Date,
      required: true
    },
    meals: [mealDaySchema]
  },
  {
    timestamps: true
  }
);

// Prevent duplicate weekly plans for the same user
mealPlanSchema.index({ user: 1, weekStart: 1 }, { unique: true });

const MealPlan = mongoose.model('MealPlan', mealPlanSchema);
module.exports = MealPlan;
