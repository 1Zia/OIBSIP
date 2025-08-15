const { validationResult, check } = require('express-validator');

// Middleware to validate request
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array(),
    });
  }
  next();
};

// Validation rules for user registration
const registerValidation = [
  check('name', 'Name is required').not().isEmpty(),
  check('email', 'Please include a valid email').isEmail(),
  check('password', 'Password must be at least 6 characters').isLength({ min: 6 }),
];

// Validation rules for user login
const loginValidation = [
  check('email', 'Please include a valid email').isEmail(),
  check('password', 'Password is required').exists(),
];

// Validation rules for forgot password
const forgotPasswordValidation = [
  check('email', 'Please include a valid email').isEmail(),
];

// Validation rules for reset password
const resetPasswordValidation = [
  check('password', 'Password must be at least 6 characters').isLength({ min: 6 }),
];

// Validation rules for update password
const updatePasswordValidation = [
  check('currentPassword', 'Current password is required').exists(),
  check('newPassword', 'New password must be at least 6 characters').isLength({ min: 6 }),
];

// Validation rules for creating a pizza
const createPizzaValidation = [
  check('name', 'Name is required').not().isEmpty(),
  check('price', 'Price is required and must be a number').isNumeric(),
  check('description', 'Description is required').not().isEmpty(),
  check('category', 'Category is required').not().isEmpty(),
];

// Validation rules for creating an order
const createOrderValidation = [
  check('items', 'Items are required').isArray({ min: 1 }),
  check('shippingAddress', 'Shipping address is required').not().isEmpty(),
  check('phoneNumber', 'Phone number is required').not().isEmpty(),
  check('paymentMethod', 'Payment method is required').not().isEmpty(),
  check('totalAmount', 'Total amount is required and must be a number').isNumeric(),
];

// Validation rules for updating order status
const updateOrderStatusValidation = [
  check('status', 'Status is required').isIn([
    'received',
    'in-kitchen',
    'out-for-delivery',
    'delivered',
    'cancelled',
  ]),
];

// Validation rules for updating inventory item
const updateInventoryItemValidation = [
  check('stock', 'Stock must be a number').optional().isNumeric(),
  check('isAvailable', 'isAvailable must be a boolean').optional().isBoolean(),
  check('price', 'Price must be a number').optional().isNumeric(),
];

// Group validation rules by controller
const authValidationRules = {
  register: registerValidation,
  login: loginValidation,
  forgotPassword: forgotPasswordValidation,
  resetPassword: resetPasswordValidation,
  updatePassword: updatePasswordValidation,
};

const pizzaValidationRules = {
  createPizza: createPizzaValidation,
  updatePizza: createPizzaValidation, // Using same validation for update
};

const orderValidationRules = {
  createOrder: createOrderValidation,
};

const adminValidationRules = {
  updateOrderStatus: updateOrderStatusValidation,
  updateInventoryItem: updateInventoryItemValidation,
  addInventoryItem: updateInventoryItemValidation, // Using same validation for add
};

module.exports = {
  validateRequest,
  authValidationRules,
  pizzaValidationRules,
  orderValidationRules,
  adminValidationRules,
};