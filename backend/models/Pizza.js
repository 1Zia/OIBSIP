const mongoose = require('mongoose');

const PizzaSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a pizza name'],
    trim: true,
    unique: true,
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
  },
  image: {
    type: String,
    default: 'default-pizza.jpg',
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price'],
    min: [0, 'Price cannot be negative'],
  },
  isCustomizable: {
    type: Boolean,
    default: true,
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  category: {
    type: String,
    enum: ['veg', 'non-veg', 'special'],
    default: 'veg',
  },
  defaultBase: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'PizzaBase',
  },
  defaultSauce: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'PizzaSauce',
  },
  defaultCheese: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'PizzaCheese',
  },
  defaultToppings: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'PizzaTopping',
  }],
  ratings: [
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
      rating: {
        type: Number,
        min: 1,
        max: 5,
      },
      review: String,
      date: {
        type: Date,
        default: Date.now,
      },
    },
  ],
  averageRating: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

// Calculate average rating before saving
PizzaSchema.pre('save', function (next) {
  if (this.ratings.length > 0) {
    this.averageRating = this.ratings.reduce((acc, item) => acc + item.rating, 0) / this.ratings.length;
  }
  next();
});

module.exports = mongoose.model('Pizza', PizzaSchema);