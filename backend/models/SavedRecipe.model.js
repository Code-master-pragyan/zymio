const mongoose = require('mongoose');

const savedRecipeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    recipe: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Recipe',
      required: true
    },
    savedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: false // we use savedAt instead
  }
);

// Prevent duplicate saves
savedRecipeSchema.index({ user: 1, recipe: 1 }, { unique: true });

const SavedRecipe = mongoose.model('SavedRecipe', savedRecipeSchema);
module.exports = SavedRecipe;
