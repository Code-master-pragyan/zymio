const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

/**
 * Uploads a file buffer to Cloudinary using unsigned upload with a preset.
 * This avoids API key permission issues (actions=["create"]).
 * @param {Buffer} fileBuffer - The buffer of the file to upload
 * @param {string} folder - The destination folder on Cloudinary
 * @returns {Promise<object>} The Cloudinary upload response object
 */
const uploadStream = (fileBuffer, folder = 'zymio_recipes') => {
  const uploadPreset = process.env.CLOUDINARY_UPLOAD_PRESET;

  return new Promise((resolve, reject) => {
    const options = uploadPreset
      ? { upload_preset: uploadPreset, folder, resource_type: 'auto', quality: 'auto:eco' }
      : { folder, resource_type: 'auto', quality: 'auto:eco' };

    const stream = cloudinary.uploader.upload_stream(
      options,
      (error, result) => {
        if (error) {
          return reject(error);
        }
        resolve(result);
      }
    );
    stream.end(fileBuffer);
  });
};

module.exports = {
  cloudinary,
  uploadStream
};
