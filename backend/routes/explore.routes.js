const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { getExploreFeed } = require('../controllers/explore.controller');

// GET /api/explore - Feed can be accessed with auth to populate like/save state
router.get('/', auth, getExploreFeed);

module.exports = router;
