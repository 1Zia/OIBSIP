const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  items: [
    {
      pizza: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Pizza',
      },
      customPizza: {
        base: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'PizzaBase',
        },
        sauce: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'PizzaSauce',
        },
        cheese: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'PizzaCheese',
        },
        toppings: [
          {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'PizzaTopping',
          },
        ],
      },
      quantity: {
        type: Number,
        required: true,
        min: [1, 'Quantity cannot be less than 1'],
      },
      price: {
        type: Number,
        required: true,
      },
      isCustom: {
        type: Boolean,
        default: false,
      },
    },
  ],
  totalAmount: {
    type: Number,
    required: true,
  },
  shippingAddress: {
    street: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    state: {
      type: String,
      required: true,
    },
    zipCode: {
      type: String,
      required: true,
    },
    country: {
      type: String,
      required: true,
    },
  },
  phoneNumber: {
    type: String,
    required: true,
  },
  paymentMethod: {
    type: String,
    enum: ['stripe', 'cod'],
    default: 'stripe',
  },
  paymentResult: {
    id: String,
    status: String,
    update_time: String,
    email_address: String,
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending',
  },
  orderStatus: {
    type: String,
    enum: ['placed', 'received', 'in-kitchen', 'out-for-delivery', 'delivered', 'cancelled'],
    default: 'placed',
  },
  statusUpdates: [
    {
      status: {
        type: String,
        enum: ['placed', 'received', 'in-kitchen', 'out-for-delivery', 'delivered', 'cancelled'],
      },
      timestamp: {
        type: Date,
        default: Date.now,
      },
      updatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    },
  ],
  deliveryInstructions: String,
  isDelivered: {
    type: Boolean,
    default: false,
  },
  deliveredAt: Date,
}, { timestamps: true });

// Add initial status update when order is created
OrderSchema.pre('save', function (next) {
  if (this.isNew) {
    this.statusUpdates.push({
      status: 'placed',
      timestamp: Date.now(),
      updatedBy: this.user,
    });
  }
  next();
});

module.exports = mongoose.model('Order', OrderSchema);