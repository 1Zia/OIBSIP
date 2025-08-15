const mongoose = require('mongoose');

// Pizza Base Schema
const PizzaBaseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a base name'],
    trim: true,
    unique: true,
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price'],
    min: [0, 'Price cannot be negative'],
  },
  image: {
    type: String,
    default: 'default-base.jpg',
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  stock: {
    type: Number,
    required: [true, 'Please provide stock quantity'],
    min: [0, 'Stock cannot be negative'],
  },
}, { timestamps: true });

// Pizza Sauce Schema
const PizzaSauceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a sauce name'],
    trim: true,
    unique: true,
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price'],
    min: [0, 'Price cannot be negative'],
  },
  image: {
    type: String,
    default: 'default-sauce.jpg',
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  stock: {
    type: Number,
    required: [true, 'Please provide stock quantity'],
    min: [0, 'Stock cannot be negative'],
  },
}, { timestamps: true });

// Pizza Cheese Schema
const PizzaCheeseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a cheese name'],
    trim: true,
    unique: true,
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price'],
    min: [0, 'Price cannot be negative'],
  },
  image: {
    type: String,
    default: 'default-cheese.jpg',
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  stock: {
    type: Number,
    required: [true, 'Please provide stock quantity'],
    min: [0, 'Stock cannot be negative'],
  },
}, { timestamps: true });

// Pizza Topping Schema
const PizzaToppingSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a topping name'],
    trim: true,
    unique: true,
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price'],
    min: [0, 'Price cannot be negative'],
  },
  image: {
    type: String,
    default: 'default-topping.jpg',
  },
  category: {
    type: String,
    enum: ['veggies', 'meat'],
    required: [true, 'Please specify if this is a veggie or meat topping'],
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  stock: {
    type: Number,
    required: [true, 'Please provide stock quantity'],
    min: [0, 'Stock cannot be negative'],
  },
}, { timestamps: true });

const PizzaBase = mongoose.model('PizzaBase', PizzaBaseSchema);
const PizzaSauce = mongoose.model('PizzaSauce', PizzaSauceSchema);
const PizzaCheese = mongoose.model('PizzaCheese', PizzaCheeseSchema);
const PizzaTopping = mongoose.model('PizzaTopping', PizzaToppingSchema);

module.exports = {
  PizzaBase,
  PizzaSauce,
  PizzaCheese,
  PizzaTopping,
};