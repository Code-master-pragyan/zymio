const express = require('express');
const auth = require('../middlewares/auth');
const tipController = require('../controllers/tip.controller');

const router = express.Router();

router.post('/create-order', auth, tipController.createOrder);
router.post('/verify', auth, tipController.verifyPayment);

module.exports = router;
