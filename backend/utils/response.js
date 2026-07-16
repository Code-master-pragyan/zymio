const { ApiResponse } = require('./apiResponse');

const sendResponse = (res, statusCode, data, message) => {
  return res.status(statusCode).json(new ApiResponse(statusCode, data, message));
};

module.exports = { sendResponse };
