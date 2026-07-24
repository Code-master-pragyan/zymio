const mongoose = require('mongoose');

const ingredientSchema = new mongoose.Schema(
  {
    ingredientName: { type: String, required: true, trim: true },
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
    calories: { type: Number, default: 0 },
    protein: { type: Number, default: 0 },
    carbs: { type: Number, default: 0 },
    fat: { type: Number, default: 0 },
    fiber: { type: Number, default: 0 }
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

// Index on dietaryTags
recipeSchema.index({ dietaryTags: 1 });
recipeSchema.index({ createdAt: -1 });

const Recipe = mongoose.model('Recipe', recipeSchema);
module.exports = Recipe;
