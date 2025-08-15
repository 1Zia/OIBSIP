const express = require('express');
const router = express.Router();
const {
  getPizzas,
  getPizza,
  createPizza,
  updatePizza,
  deletePizza,
  getPizzaBases,
  getPizzaSauces,
  getPizzaCheeses,
  getPizzaToppings,
  getPizzaToppingsByCategory,
} = require('../controllers/pizzaController');
const { protect, authorize } = require('../middleware/auth');
const { validateRequest, pizzaValidationRules } = require('../middleware/validator');

// Public routes
router.get('/', getPizzas);
router.get('/bases', getPizzaBases);
router.get('/sauces', getPizzaSauces);
router.get('/cheeses', getPizzaCheeses);
router.get('/toppings', getPizzaToppings);
router.get('/toppings/:category', getPizzaToppingsByCategory);
router.get('/:id', getPizza);

// Admin routes
router.post('/', protect, authorize('admin'), pizzaValidationRules.createPizza, validateRequest, createPizza);
router.put('/:id', protect, authorize('admin'), pizzaValidationRules.updatePizza, validateRequest, updatePizza);
router.delete('/:id', protect, authorize('admin'), deletePizza);

module.exports = router;