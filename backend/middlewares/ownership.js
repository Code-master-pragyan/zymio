const { ApiError } = require('../utils/apiError');

/**
 * Middleware to check if the authenticated user owns a resource
 * @param {Object} Model - Mongoose model
 * @param {String} idParam - Request param name containing the resource ID (e.g., 'id')
 * @param {String} userField - The field on the document that references the user (e.g., 'author', 'owner', 'user')
 */
const checkOwnership = (Model, idParam = 'id', userField = 'owner') => {
  return async (req, res, next) => {
    try {
      const resourceId = req.params[idParam];
      const resource = await Model.findById(resourceId);

      if (!resource) {
        throw new ApiError(404, 'Resource not found');
      }

      if (resource[userField].toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        throw new ApiError(403, 'Not authorized to modify this resource');
      }

      // Attach resource to request so downstream handlers don't have to fetch it again
      req.resource = resource;
      next();
    } catch (error) {
      next(error);
    }
  };
};

module.exports = checkOwnership;
