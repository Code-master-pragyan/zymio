const mongoose = require('mongoose');

const mealSchema = new mongoose.Schema(
  {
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
    },
    snacks: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Recipe'
      }
    ]
  },
  { _id: false }
);

const mealPlanSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    weekStart: {
      type: Date,
      required: true
    },
    days: [mealSchema]
  },
  {
    timestamps: true
  }
);

const MealPlan = mongoose.model('MealPlan', mealPlanSchema);
module.exports = MealPlan;
