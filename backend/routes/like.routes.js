const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { toggleLike } = require('../controllers/like.controller');

router.post('/:postId/like', auth, toggleLike);

module.exports = router;
