const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { createCheckoutSession, stripeWebhook, getStripeConfig } = require('../controllers/paymentController');
const { validateRequest } = require('../middleware/validator');

// @desc    Create Stripe checkout session
// @route   POST /api/payments/create-checkout-session
// @access  Private
router.post('/create-checkout-session', protect, createCheckoutSession);

// @desc    Handle Stripe webhook
// @route   POST /api/payments/webhook
// @access  Public
router.post('/webhook', express.raw({type: 'application/json'}), stripeWebhook);

// @desc    Get Stripe publishable key
// @route   GET /api/payments/config
// @access  Private
router.get('/config', protect, getStripeConfig);

module.exports = router;