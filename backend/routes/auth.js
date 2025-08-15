const express = require('express');
const router = express.Router();
const {
  register,
  login,
  getMe,
  verifyEmail,
  forgotPassword,
  resetPassword,
  updatePassword,
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const { validateRequest, authValidationRules } = require('../middleware/validator');

// Public routes
router.post('/register', authValidationRules.register, validateRequest, register);
router.post('/login', authValidationRules.login, validateRequest, login);
router.get('/verify-email/:token', verifyEmail);
router.post('/forgot-password', authValidationRules.forgotPassword, validateRequest, forgotPassword);
router.put('/reset-password/:token', authValidationRules.resetPassword, validateRequest, resetPassword);

// Protected routes
router.get('/me', protect, getMe);
router.put('/update-password', protect, authValidationRules.updatePassword, validateRequest, updatePassword);

module.exports = router;