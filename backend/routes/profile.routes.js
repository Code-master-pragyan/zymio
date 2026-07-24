const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const {
  getCurrentProfile,
  getProfileByUsername,
  updateProfile
} = require('../controllers/profile.controller');

router.get('/me', auth, getCurrentProfile);
router.put('/me', auth, updateProfile);
router.get('/:username', getProfileByUsername);

module.exports = router;