const express = require('express');
const webhookController = require('../controllers/webhook.controller');

const router = express.Router();

// Webhook endpoint (doesn't need auth, verified by signature)
router.post('/razorpay', webhookController.handleRazorpayWebhook);

module.exports = router;
