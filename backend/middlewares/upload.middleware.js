const multer = require('multer');
const { ApiError } = require('../utils/apiError');

// Memory storage keeps the file in a buffer
const storage = multer.memoryStorage();

// File filter to allow images or videos
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/') || file.mimetype.startsWith('video/')) {
    cb(null, true);
  } else {
    cb(new ApiError(400, 'Unsupported file type. Only images and videos are allowed.'), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  }
});

// Single upload middleware expecting field name 'file'
const uploadSingle = upload.single('file');

module.exports = {
  upload,
  uploadSingle
};
