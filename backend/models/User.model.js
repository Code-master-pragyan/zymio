const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true
    },
    fullName: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      index: true
    },
    password: {
      type: String,
      required: true
    },
    profileImage: {
      type: String,
      default: ''
    },
    bio: {
      type: String,
      default: '',
      trim: true
    },
    location: {
      type: String,
      default: '',
      trim: true
    },
    website: {
      type: String,
      default: '',
      trim: true
    },
    followersCount: {
      type: Number,
      default: 0
    },
    followingCount: {
      type: Number,
      default: 0
    },
    recipesCount: {
      type: Number,
      default: 0
    },
    savedRecipesCount: {
      type: Number,
      default: 0
    },
    isVerified: {
      type: Boolean,
      default: false
    },
    role: {
      type: String,
      enum: ['user', 'admin', 'creator'],
      default: 'user'
    },
    status: {
      type: String,
      enum: ['active', 'blocked', 'deleted'],
      default: 'active'
    },
    preferences: {
      favoriteCuisine: {
        type: String,
        default: ''
      },
      dietaryPreferences: {
        primaryDiets: [{ type: String }],
        dietaryTags: [{ type: String }]
      },
      language: {
        type: String,
        default: 'en'
      }
    },
    tokenVersion: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

const User = mongoose.model('User', userSchema);
module.exports = User;
