const mongoose = require('mongoose');
const { Tip, CreatorPaymentProfile, Recipe, User } = require('../models');
const { ApiError } = require('../utils/apiError');
const { sendResponse } = require('../utils/response');

/**
 * Get Creator Payment Profile
 */
const getProfile = async (req, res, next) => {
  try {
    let profile = await CreatorPaymentProfile.findOne({ user: req.user._id });
    if (!profile) {
      // Return default empty profile if none exists yet
      return sendResponse(res, 200, {
        earningsEnabled: false,
        preferredPayoutMethod: 'upi',
        accountHolderName: '',
        demoAccountNumber: '',
        ifscCode: '',
        upiId: ''
      });
    }
    
    // Mask account number
    let maskedAccount = '';
    if (profile.demoAccountNumber) {
      const len = profile.demoAccountNumber.length;
      maskedAccount = len > 4 
        ? '•'.repeat(len - 4) + profile.demoAccountNumber.slice(-4)
        : profile.demoAccountNumber;
    }

    sendResponse(res, 200, {
      earningsEnabled: profile.earningsEnabled,
      preferredPayoutMethod: profile.preferredPayoutMethod,
      accountHolderName: profile.accountHolderName,
      maskedAccountNumber: maskedAccount,
      ifscCode: profile.ifscCode,
      upiId: profile.upiId
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update/Create Creator Payment Profile
 */
const updateProfile = async (req, res, next) => {
  try {
    const { 
      earningsEnabled, 
      preferredPayoutMethod, 
      accountHolderName, 
      demoAccountNumber, 
      ifscCode, 
      upiId 
    } = req.body;

    const updateData = {};
    if (earningsEnabled !== undefined) updateData.earningsEnabled = earningsEnabled;
    if (preferredPayoutMethod) updateData.preferredPayoutMethod = preferredPayoutMethod;
    if (accountHolderName !== undefined) updateData.accountHolderName = accountHolderName;
    if (demoAccountNumber !== undefined && demoAccountNumber.trim() !== '') {
      updateData.demoAccountNumber = demoAccountNumber; // Only update if explicitly provided
    }
    if (ifscCode !== undefined) updateData.ifscCode = ifscCode;
    if (upiId !== undefined) updateData.upiId = upiId;

    const profile = await CreatorPaymentProfile.findOneAndUpdate(
      { user: req.user._id },
      { $set: updateData },
      { new: true, upsert: true }
    );

    sendResponse(res, 200, { success: true }, 'Payment profile updated successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * Get Earnings Summary
 */
const getSummary = async (req, res, next) => {
  try {
    const userId = req.user._id;

    // Get current date boundaries
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0,0,0,0);

    const summary = await Tip.aggregate([
      { 
        $match: { 
          recipient: new mongoose.Types.ObjectId(userId),
          paymentStatus: 'paid' 
        } 
      },
      {
        $group: {
          _id: null,
          totalEarnings: { $sum: '$amount' },
          totalTips: { $sum: 1 },
          thisMonthEarnings: {
            $sum: {
              $cond: [{ $gte: ['$createdAt', startOfMonth] }, '$amount', 0]
            }
          },
          thisWeekEarnings: {
            $sum: {
              $cond: [{ $gte: ['$createdAt', startOfWeek] }, '$amount', 0]
            }
          }
        }
      }
    ]);

    const result = summary.length > 0 ? summary[0] : {
      totalEarnings: 0,
      totalTips: 0,
      thisMonthEarnings: 0,
      thisWeekEarnings: 0
    };

    delete result._id;

    sendResponse(res, 200, result);
  } catch (error) {
    next(error);
  }
};

/**
 * Get Earnings Grouped by Recipe
 */
const getEarningsByRecipe = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const recipeEarnings = await Tip.aggregate([
      { 
        $match: { 
          recipient: new mongoose.Types.ObjectId(userId),
          paymentStatus: 'paid' 
        } 
      },
      {
        $group: {
          _id: '$post',
          totalEarnings: { $sum: '$amount' },
          tipCount: { $sum: 1 },
          lastTipAt: { $max: '$createdAt' }
        }
      },
      {
        $lookup: {
          from: 'recipes',
          localField: '_id',
          foreignField: '_id',
          as: 'recipeDetails'
        }
      },
      {
        $unwind: {
          path: '$recipeDetails',
          preserveNullAndEmptyArrays: true // keep even if recipe was deleted
        }
      },
      {
        $project: {
          _id: 1,
          totalEarnings: 1,
          tipCount: 1,
          lastTipAt: 1,
          title: { $ifNull: ['$recipeDetails.title', 'Deleted Recipe'] },
          image: { $ifNull: ['$recipeDetails.recipeImage', null] }
        }
      },
      { $sort: { totalEarnings: -1 } }
    ]);

    sendResponse(res, 200, recipeEarnings);
  } catch (error) {
    next(error);
  }
};

/**
 * Get Tip History (Tippers list)
 */
const getTipHistory = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const limit = parseInt(req.query.limit) || 20;
    const page = parseInt(req.query.page) || 1;
    const skip = (page - 1) * limit;

    // Optional filter by post
    const matchQuery = {
      recipient: userId,
      paymentStatus: 'paid'
    };

    if (req.query.postId) {
      matchQuery.post = req.query.postId;
    }

    const tips = await Tip.find(matchQuery)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('sender', 'username fullName profileImage')
      .populate('post', 'title') // just the title
      .lean();

    const total = await Tip.countDocuments(matchQuery);

    sendResponse(res, 200, {
      tips,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProfile,
  updateProfile,
  getSummary,
  getEarningsByRecipe,
  getTipHistory
};
