const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { ApiError } = require('../utils/apiError');

const auth = async (req, res, next) => {
  try {
    let token;
    
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies && req.cookies.jwt) {
      token = req.cookies.jwt;
    }

    if (!token) {
      throw new ApiError(401, 'Not authorized, no token');
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      throw new ApiError(401, 'Not authorized, user not found');
    }

    if (user.status !== 'active') {
      throw new ApiError(403, 'Account is not active');
    }

    if (decoded.tokenVersion !== user.tokenVersion) {
      throw new ApiError(401, 'Session expired. Please log in again.');
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      next(new ApiError(401, 'Not authorized, token expired'));
    } else if (error.name === 'JsonWebTokenError') {
      next(new ApiError(401, 'Not authorized, token failed'));
    } else {
      next(error);
    }
  }
};

module.exports = auth;
