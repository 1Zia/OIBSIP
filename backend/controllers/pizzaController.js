const Pizza = require('../models/Pizza');
const { PizzaBase, PizzaSauce, PizzaCheese, PizzaTopping } = require('../models/PizzaComponents');

// @desc    Get all pizzas
// @route   GET /api/pizzas
// @access  Public
exports.getPizzas = async (req, res) => {
  try {
    const pizzas = await Pizza.find({ isAvailable: true })
      .populate('defaultBase')
      .populate('defaultSauce')
      .populate('defaultCheese')
      .populate('defaultToppings');

    res.status(200).json({
      success: true,
      count: pizzas.length,
      data: pizzas,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get single pizza
// @route   GET /api/pizzas/:id
// @access  Public
exports.getPizza = async (req, res) => {
  try {
    const pizza = await Pizza.findById(req.params.id)
      .populate('defaultBase')
      .populate('defaultSauce')
      .populate('defaultCheese')
      .populate('defaultToppings');

    if (!pizza) {
      return res.status(404).json({
        success: false,
        message: 'Pizza not found',
      });
    }

    res.status(200).json({
      success: true,
      data: pizza,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Create new pizza
// @route   POST /api/pizzas
// @access  Private/Admin
exports.createPizza = async (req, res) => {
  try {
    const pizza = await Pizza.create(req.body);

    res.status(201).json({
      success: true,
      data: pizza,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update pizza
// @route   PUT /api/pizzas/:id
// @access  Private/Admin
exports.updatePizza = async (req, res) => {
  try {
    let pizza = await Pizza.findById(req.params.id);

    if (!pizza) {
      return res.status(404).json({
        success: false,
        message: 'Pizza not found',
      });
    }

    pizza = await Pizza.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: pizza,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete pizza
// @route   DELETE /api/pizzas/:id
// @access  Private/Admin
exports.deletePizza = async (req, res) => {
  try {
    const pizza = await Pizza.findById(req.params.id);

    if (!pizza) {
      return res.status(404).json({
        success: false,
        message: 'Pizza not found',
      });
    }

    await pizza.remove();

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all pizza bases
// @route   GET /api/pizzas/bases
// @access  Public
exports.getPizzaBases = async (req, res) => {
  try {
    const bases = await PizzaBase.find({ isAvailable: true });

    res.status(200).json({
      success: true,
      count: bases.length,
      data: bases,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all pizza sauces
// @route   GET /api/pizzas/sauces
// @access  Public
exports.getPizzaSauces = async (req, res) => {
  try {
    const sauces = await PizzaSauce.find({ isAvailable: true });

    res.status(200).json({
      success: true,
      count: sauces.length,
      data: sauces,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all pizza cheeses
// @route   GET /api/pizzas/cheeses
// @access  Public
exports.getPizzaCheeses = async (req, res) => {
  try {
    const cheeses = await PizzaCheese.find({ isAvailable: true });

    res.status(200).json({
      success: true,
      count: cheeses.length,
      data: cheeses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all pizza toppings
// @route   GET /api/pizzas/toppings
// @access  Public
exports.getPizzaToppings = async (req, res) => {
  try {
    const toppings = await PizzaTopping.find({ isAvailable: true });

    res.status(200).json({
      success: true,
      count: toppings.length,
      data: toppings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all pizza toppings by category
// @route   GET /api/pizzas/toppings/:category
// @access  Public
exports.getPizzaToppingsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    
    if (!['veggies', 'meat'].includes(category)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category. Must be either veggies or meat',
      });
    }
    
    const toppings = await PizzaTopping.find({ 
      category, 
      isAvailable: true 
    });

    res.status(200).json({
      success: true,
      count: toppings.length,
      data: toppings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};