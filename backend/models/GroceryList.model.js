const mongoose = require('mongoose');

const groceryItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    originalNames: [{ type: String, trim: true }],
    quantity: { type: Number, default: null },
    unit: { type: String, default: '', trim: true },
    category: { type: String, default: 'Other' },
    checked: { type: Boolean, default: false },
    source: { type: String, enum: ['meal-plan', 'manual'], default: 'meal-plan' },
    sourceRecipes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Recipe' }]
  },
  { _id: true } // Keeps _id to easily toggle item state
);

const groceryListSchema = new mongoose.Schema(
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
    weekEnd: {
      type: Date,
      required: true
    },
    items: [groceryItemSchema],
    lastGeneratedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

groceryListSchema.index({ user: 1, weekStart: 1 }, { unique: true });

const GroceryList = mongoose.model('GroceryList', groceryListSchema);
module.exports = GroceryList;
