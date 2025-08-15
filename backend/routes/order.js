const express = require('express');
const router = express.Router();
const {
  createOrder,
  getOrderById,
  getMyOrders,
  cancelOrder,
} = require('../controllers/orderController');
const { protect } = require('../middleware/auth');
const { validateRequest, orderValidationRules } = require('../middleware/validator');

// All routes require authentication
router.use(protect);

// Order routes
router.post('/', orderValidationRules.createOrder, validateRequest, createOrder);
router.get('/myorders', getMyOrders);
router.get('/:id', getOrderById);
// Payment routes have been moved to payment.js
router.put('/:id/cancel', cancelOrder);

module.exports = router;