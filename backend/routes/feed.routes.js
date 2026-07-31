const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { getFeed } = require('../controllers/feed.controller');

router.get('/', auth, getFeed);

module.exports = router;
