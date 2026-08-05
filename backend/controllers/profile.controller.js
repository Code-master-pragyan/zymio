const { User } = require('../models');
const { ApiError } = require('../utils/apiError');
const { sendResponse } = require('../utils/response');

const getCurrentProfile = async (req, res, next) => {
  try {
    // req.user is populated by auth middleware, without password
    sendResponse(res, 200, req.user, 'Current profile retrieved successfully');
  } catch (error) {
    next(error);
  }
};

const getProfileByUsername = async (req, res, next) => {
  try {
    const { username } = req.params;
    
    // Select public fields only (exclude password, email, role, preferences, etc.)
    const user = await User.findOne({ username }).select('-password -email -role -preferences -status');
    
    if (!user) {
      throw new ApiError(404, 'User profile not found');
    }

    sendResponse(res, 200, user, 'Profile retrieved successfully');
  } catch (error) {
    next(error);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const { fullName, bio, location, website, profileImage, dietaryPreferences } = req.body;
    
    const updateData = {};
    if (fullName !== undefined) updateData.fullName = fullName;
    if (bio !== undefined) updateData.bio = bio;
    if (location !== undefined) updateData.location = location;
    if (website !== undefined) updateData.website = website;
    if (profileImage !== undefined) updateData.profileImage = profileImage;
    if (dietaryPreferences !== undefined) {
      updateData['preferences.dietaryPreferences'] = dietaryPreferences;
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updateData },
      { new: true, runValidators: true }
    ).select('-password');

    sendResponse(res, 200, updatedUser, 'Profile updated successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCurrentProfile,
  getProfileByUsername,
  updateProfile
};
