const { sendResponse } = require('../utils/response');

const placeholder = async (req, res, next) => {
  sendResponse(res, 200, null, 'Not Implemented Yet - recipe');
};

module.exports = { placeholder };
