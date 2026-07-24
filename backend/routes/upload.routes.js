const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { uploadSingle } = require('../middlewares/upload.middleware');
const { uploadFile } = require('../controllers/upload.controller');

// POST /api/upload - authenticated users can upload media
router.post('/', auth, uploadSingle, uploadFile);

module.exports = router;
