const { uploadStream } = require('../config/cloudinary');
const { ApiError } = require('../utils/apiError');
const { sendResponse } = require('../utils/response');

//Handles uploading a single file to Cloudinary
const uploadFile = async (req, res, next) => {
  try {
    if (!req.file) {
      throw new ApiError(400, 'Please select a file to upload');
    }

    // Determine folder name based on optional request query or fallback to default
    const folder = req.query.folder || 'zymio_recipes';

    // Upload using Cloudinary stream
    const result = await uploadStream(req.file.buffer, folder);

    // Return the secure URL
    sendResponse(
      res,
      200,
      {
        url: result.secure_url,
        public_id: result.public_id,
        bytes: result.bytes,
        format: result.format
      },
      'File uploaded successfully'
    );
  } catch (error) {
    next(error);
  }
};

module.exports = {
  uploadFile
};
