const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { User } = require('../models');
const { ApiError } = require('../utils/apiError');
const { sendResponse } = require('../utils/response');

const generateTokenAndSetCookie = (res, userId, tokenVersion = 0) => {
  const token = jwt.sign({ id: userId, tokenVersion }, process.env.JWT_SECRET, {
    expiresIn: '7d'
  });

  res.cookie('jwt', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
  });

  return token;
};

const register = async (req, res, next) => {
  try {
    const { username, fullName, email, password } = req.body;

    if (!username || !fullName || !email || !password) {
      throw new ApiError(400, 'Please provide all required fields');
    }

    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      throw new ApiError(400, 'Email is already in use');
    }

    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      throw new ApiError(400, 'Username is already taken');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      username,
      fullName,
      email,
      password: hashedPassword
    });

    await newUser.save();

    const token = generateTokenAndSetCookie(res, newUser._id, newUser.tokenVersion);

    const userToReturn = newUser.toObject();
    delete userToReturn.password;

    sendResponse(res, 201, { user: userToReturn, token }, 'Registration successful');
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new ApiError(400, 'Please provide email and password');
    }

    const user = await User.findOne({ email });
    if (!user) {
      throw new ApiError(401, 'Invalid credentials');
    }

    if (user.status !== 'active') {
      throw new ApiError(403, 'Account is not active');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new ApiError(401, 'Invalid credentials');
    }

    user.tokenVersion += 1;
    await user.save();

    const token = generateTokenAndSetCookie(res, user._id, user.tokenVersion);

    const userToReturn = user.toObject();
    delete userToReturn.password;

    sendResponse(res, 200, { user: userToReturn, token }, 'Login successful');
  } catch (error) {
    next(error);
  }
};

const logout = async (req, res, next) => {
  try {
    res.cookie('jwt', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
      expires: new Date(0)
    });

    sendResponse(res, 200, null, 'Logged out successfully');
  } catch (error) {
    next(error);
  }
};

const getMe = async (req, res, next) => {
  try {
    // req.user is attached by auth middleware
    sendResponse(res, 200, { user: req.user }, 'Current user retrieved');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  logout,
  getMe
};
