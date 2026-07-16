const express = require('express');
const router = express.Router();
const { placeholder } = require('../controllers/feed.controller');

router.get('/', placeholder);
router.post('/', placeholder);
router.put('/', placeholder);
router.delete('/', placeholder);

module.exports = router;
