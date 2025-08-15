const Order = require('../models/Order');
const User = require('../models/User');
const { sendOrderStatusUpdate } = require('../utils/sendEmail');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
exports.createOrder = async (req, res) => {
  try {
    const {
      items,
      shippingAddress,
      phoneNumber,
      paymentMethod,
      totalAmount,
      deliveryInstructions,
    } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No order items',
      });
    }

    // Create order
    const order = await Order.create({
      user: req.user.id,
      items,
      shippingAddress,
      phoneNumber,
      paymentMethod,
      totalAmount,
      deliveryInstructions,
    });

    res.status(201).json({
      success: true,
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate({
        path: 'user',
        select: 'name email',
      })
      .populate({
        path: 'items.pizza',
        select: 'name price image',
      })
      .populate({
        path: 'items.customPizza.base',
        select: 'name price',
      })
      .populate({
        path: 'items.customPizza.sauce',
        select: 'name price',
      })
      .populate({
        path: 'items.customPizza.cheese',
        select: 'name price',
      })
      .populate({
        path: 'items.customPizza.toppings',
        select: 'name price category',
      });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    // Check if the order belongs to the logged in user or is an admin
    if (order.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to access this order',
      });
    }

    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate({
        path: 'items.pizza',
        select: 'name price image',
      })
      .populate({
        path: 'items.customPizza.base',
        select: 'name price',
      })
      .populate({
        path: 'items.customPizza.sauce',
        select: 'name price',
      })
      .populate({
        path: 'items.customPizza.cheese',
        select: 'name price',
      })
      .populate({
        path: 'items.customPizza.toppings',
        select: 'name price category',
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Note: Razorpay payment functions have been removed and replaced with Stripe implementation in paymentController.js

// Note: Payment verification is now handled by Stripe webhook in paymentController.js

// @desc    Cancel order
// @route   PUT /api/orders/:id/cancel
// @access  Private
exports.cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    // Check if the order belongs to the logged in user
    if (order.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to access this order',
      });
    }

    // Check if order can be cancelled
    if (['delivered', 'out-for-delivery'].includes(order.orderStatus)) {
      return res.status(400).json({
        success: false,
        message: 'Order cannot be cancelled at this stage',
      });
    }

    // Update order status
    order.orderStatus = 'cancelled';
    order.statusUpdates.push({
      status: 'cancelled',
      timestamp: Date.now(),
      updatedBy: req.user.id,
    });

    const updatedOrder = await order.save();

    // Send email notification to user
    try {
      const user = await User.findById(req.user.id);
      await sendOrderStatusUpdate({
        email: user.email,
        orderId: order._id,
        status: 'cancelled',
      });
    } catch (err) {
      console.error('Email notification failed:', err);
    }

    res.status(200).json({
      success: true,
      data: updatedOrder,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};