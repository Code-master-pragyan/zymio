const mongoose = require('mongoose');
const { PRIMARY_DIETS } = require('../utils/dietary.constants');

const ingredientSchema = new mongoose.Schema(
  {
    ingredientName: { type: String, required: true, trim: true },
    normalizedName: { type: String, trim: true },
    quantity: { type: Number, required: true },
    unit: { type: String, required: true, trim: true },
    optional: { type: Boolean, default: false }
  },
  { _id: false }
);

const stepSchema = new mongoose.Schema(
  {
    stepNumber: { type: Number, required: true },
    instruction: { type: String, required: true, trim: true },
    image: { type: String, default: '' },
    videoTimestamp: { type: Number, default: 0 } // in seconds
  },
  { _id: false }
);

const nutritionSchema = new mongoose.Schema(
  {
    calories: { type: Number },
    protein: { type: Number },
    carbohydrates: { type: Number },
    fat: { type: Number },
    fiber: { type: Number },
    sugar: { type: Number },
    sodium: { type: Number }
  },
  { _id: false }
);

const mediaSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['image', 'video'], required: true },
    url: { type: String, required: true },
    publicId: { type: String }
  },
  { _id: false }
);

const recipeSchema = new mongoose.Schema(
  {
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    title: {
      type: String,
      required: true,
      trim: true,
      index: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    ingredients: [ingredientSchema],
    normalizedIngredients: [{ type: String, trim: true }],
    steps: [stepSchema],
    cookTime: {
      type: Number,
      required: true // in minutes
    },
    prepTime: {
      type: Number,
      required: true // in minutes
    },
    servings: {
      type: Number,
      required: true
    },
    difficulty: {
      type: String,
      trim: true,
      default: 'medium'
    },
    cuisine: {
      type: String,
      trim: true,
      index: true
    },
    mealType: {
      type: String,
      trim: true
    },
    primaryDiet: {
      type: String,
      enum: [...PRIMARY_DIETS],
      default: 'unclassified',
      index: true
    },
    dietaryTags: [
      {
        type: String,
        trim: true
      }
    ],
    recipeImage: {
      type: String,
      default: ''
    },
    recipeVideo: {
      type: String,
      default: ''
    },
    media: [mediaSchema],
    nutrition: nutritionSchema,
    likesCount: {
      type: Number,
      default: 0
    },
    commentsCount: {
      type: Number,
      default: 0
    },
    sharesCount: {
      type: Number,
      default: 0
    },
    savedCount: {
      type: Number,
      default: 0
    },
    averageRating: {
      type: Number,
      default: 0
    },
    totalRatings: {
      type: Number,
      default: 0
    },
    visibility: {
      type: String,
      enum: ['public', 'private', 'followersOnly'],
      default: 'public'
    },
    thought: {
      type: String,
      default: '',
      trim: true
    },
    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'published'
    }
  },
  {
    timestamps: true
  }
);

// Indexes
recipeSchema.index({ dietaryTags: 1 });
recipeSchema.index({ normalizedIngredients: 1 });
recipeSchema.index({ visibility: 1, status: 1, createdAt: -1, _id: -1 });
recipeSchema.index({ createdAt: -1 });

const Recipe = mongoose.model('Recipe', recipeSchema);
module.exports = Recipe;
