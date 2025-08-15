const express = require('express');
const router = express.Router();
const {
  getInventory,
  updateInventoryItem,
  addInventoryItem,
  deleteInventoryItem,
  checkInventoryThresholds,
  getOrders,
  getOrder,
  updateOrderStatus,
  updateInventoryAfterOrder,
  getDashboardStats,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');
const { validateRequest, adminValidationRules } = require('../middleware/validator');

// All routes require admin authorization
router.use(protect, authorize('admin'));

// Inventory routes
router.get('/inventory', getInventory);
router.get('/inventory/check-thresholds', checkInventoryThresholds);
router.post('/inventory/:type', adminValidationRules.addInventoryItem, validateRequest, addInventoryItem);
router.put('/inventory/:type/:id', adminValidationRules.updateInventoryItem, validateRequest, updateInventoryItem);
router.delete('/inventory/:type/:id', deleteInventoryItem);

// Order routes
router.get('/orders', getOrders);
router.get('/orders/:id', getOrder);
router.put('/orders/:id/status', adminValidationRules.updateOrderStatus, validateRequest, updateOrderStatus);
router.put('/orders/:id/update-inventory', updateInventoryAfterOrder);

// Dashboard routes
router.get('/dashboard', getDashboardStats);

module.exports = router;