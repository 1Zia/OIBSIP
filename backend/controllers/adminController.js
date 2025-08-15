const { PizzaBase, PizzaSauce, PizzaCheese, PizzaTopping } = require('../models/PizzaComponents');
const Order = require('../models/Order');
const User = require('../models/User');
const { sendInventoryNotification, sendOrderStatusUpdate } = require('../utils/sendEmail');

// @desc    Get inventory status
// @route   GET /api/admin/inventory
// @access  Private/Admin
exports.getInventory = async (req, res) => {
  try {
    const bases = await PizzaBase.find();
    const sauces = await PizzaSauce.find();
    const cheeses = await PizzaCheese.find();
    const toppings = await PizzaTopping.find();

    res.status(200).json({
      success: true,
      data: {
        bases,
        sauces,
        cheeses,
        toppings,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update inventory item
// @route   PUT /api/admin/inventory/:type/:id
// @access  Private/Admin
exports.updateInventoryItem = async (req, res) => {
  try {
    const { type, id } = req.params;
    const { stock, isAvailable, price, name, description } = req.body;

    let item;
    let Model;

    // Determine which model to use based on type
    switch (type) {
      case 'base':
        Model = PizzaBase;
        break;
      case 'sauce':
        Model = PizzaSauce;
        break;
      case 'cheese':
        Model = PizzaCheese;
        break;
      case 'topping':
        Model = PizzaTopping;
        break;
      default:
        return res.status(400).json({
          success: false,
          message: 'Invalid inventory type',
        });
    }

    // Find the item
    item = await Model.findById(id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found',
      });
    }

    // Update the item
    const updateData = {};
    if (stock !== undefined) updateData.stock = stock;
    if (isAvailable !== undefined) updateData.isAvailable = isAvailable;
    if (price !== undefined) updateData.price = price;
    if (name !== undefined) updateData.name = name;
    if (description !== undefined) updateData.description = description;

    item = await Model.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Add new inventory item
// @route   POST /api/admin/inventory/:type
// @access  Private/Admin
exports.addInventoryItem = async (req, res) => {
  try {
    const { type } = req.params;
    let Model;

    // Determine which model to use based on type
    switch (type) {
      case 'base':
        Model = PizzaBase;
        break;
      case 'sauce':
        Model = PizzaSauce;
        break;
      case 'cheese':
        Model = PizzaCheese;
        break;
      case 'topping':
        Model = PizzaTopping;
        break;
      default:
        return res.status(400).json({
          success: false,
          message: 'Invalid inventory type',
        });
    }

    // Create the item
    const item = await Model.create(req.body);

    res.status(201).json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete inventory item
// @route   DELETE /api/admin/inventory/:type/:id
// @access  Private/Admin
exports.deleteInventoryItem = async (req, res) => {
  try {
    const { type, id } = req.params;
    let Model;

    // Determine which model to use based on type
    switch (type) {
      case 'base':
        Model = PizzaBase;
        break;
      case 'sauce':
        Model = PizzaSauce;
        break;
      case 'cheese':
        Model = PizzaCheese;
        break;
      case 'topping':
        Model = PizzaTopping;
        break;
      default:
        return res.status(400).json({
          success: false,
          message: 'Invalid inventory type',
        });
    }

    // Find the item
    const item = await Model.findById(id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found',
      });
    }

    // Delete the item
    await item.remove();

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

// @desc    Check inventory thresholds
// @route   GET /api/admin/inventory/check-thresholds
// @access  Private/Admin
exports.checkInventoryThresholds = async (req, res) => {
  try {
    const baseThreshold = parseInt(process.env.INVENTORY_THRESHOLD_BASE) || 20;
    const sauceThreshold = parseInt(process.env.INVENTORY_THRESHOLD_SAUCE) || 15;
    const cheeseThreshold = parseInt(process.env.INVENTORY_THRESHOLD_CHEESE) || 15;
    const veggiesThreshold = parseInt(process.env.INVENTORY_THRESHOLD_VEGGIES) || 10;
    const meatThreshold = parseInt(process.env.INVENTORY_THRESHOLD_MEAT) || 10;

    // Check bases
    const lowBases = await PizzaBase.find({ stock: { $lte: baseThreshold } });

    // Check sauces
    const lowSauces = await PizzaSauce.find({ stock: { $lte: sauceThreshold } });

    // Check cheeses
    const lowCheeses = await PizzaCheese.find({ stock: { $lte: cheeseThreshold } });

    // Check veggies toppings
    const lowVeggies = await PizzaTopping.find({
      category: 'veggies',
      stock: { $lte: veggiesThreshold },
    });

    // Check meat toppings
    const lowMeat = await PizzaTopping.find({
      category: 'meat',
      stock: { $lte: meatThreshold },
    });

    const lowItems = {
      bases: lowBases,
      sauces: lowSauces,
      cheeses: lowCheeses,
      veggies: lowVeggies,
      meat: lowMeat,
    };

    res.status(200).json({
      success: true,
      data: lowItems,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all orders
// @route   GET /api/admin/orders
// @access  Private/Admin
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate({
        path: 'user',
        select: 'name email',
      })
      .populate({
        path: 'items.pizza',
        select: 'name price',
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

// @desc    Get single order
// @route   GET /api/admin/orders/:id
// @access  Private/Admin
exports.getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate({
        path: 'user',
        select: 'name email phoneNumber address',
      })
      .populate({
        path: 'items.pizza',
        select: 'name price',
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

// @desc    Update order status
// @route   PUT /api/admin/orders/:id/status
// @access  Private/Admin
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['received', 'in-kitchen', 'out-for-delivery', 'delivered', 'cancelled'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status',
      });
    }

    const order = await Order.findById(req.params.id).populate({
      path: 'user',
      select: 'email',
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    // Update order status
    order.orderStatus = status;
    
    // Add status update to history
    order.statusUpdates.push({
      status,
      timestamp: Date.now(),
      updatedBy: req.user.id,
    });

    // If status is delivered, update isDelivered and deliveredAt
    if (status === 'delivered') {
      order.isDelivered = true;
      order.deliveredAt = Date.now();
    }

    await order.save();

    // Send email notification to user
    try {
      await sendOrderStatusUpdate({
        email: order.user.email,
        orderId: order._id,
        status,
      });
    } catch (err) {
      console.error('Email notification failed:', err);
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

// @desc    Update inventory after order
// @route   PUT /api/admin/orders/:id/update-inventory
// @access  Private/Admin
exports.updateInventoryAfterOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate({
        path: 'items.pizza',
      })
      .populate({
        path: 'items.customPizza.base',
      })
      .populate({
        path: 'items.customPizza.sauce',
      })
      .populate({
        path: 'items.customPizza.cheese',
      })
      .populate({
        path: 'items.customPizza.toppings',
      });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    // Track components that need inventory updates
    const componentsToUpdate = {
      bases: {},
      sauces: {},
      cheeses: {},
      toppings: {},
    };

    // Process each order item
    for (const item of order.items) {
      if (item.isCustom && item.customPizza) {
        // Update base inventory
        if (item.customPizza.base) {
          const baseId = item.customPizza.base._id.toString();
          if (!componentsToUpdate.bases[baseId]) {
            componentsToUpdate.bases[baseId] = {
              id: baseId,
              quantity: 0,
              name: item.customPizza.base.name,
            };
          }
          componentsToUpdate.bases[baseId].quantity += item.quantity;
        }

        // Update sauce inventory
        if (item.customPizza.sauce) {
          const sauceId = item.customPizza.sauce._id.toString();
          if (!componentsToUpdate.sauces[sauceId]) {
            componentsToUpdate.sauces[sauceId] = {
              id: sauceId,
              quantity: 0,
              name: item.customPizza.sauce.name,
            };
          }
          componentsToUpdate.sauces[sauceId].quantity += item.quantity;
        }

        // Update cheese inventory
        if (item.customPizza.cheese) {
          const cheeseId = item.customPizza.cheese._id.toString();
          if (!componentsToUpdate.cheeses[cheeseId]) {
            componentsToUpdate.cheeses[cheeseId] = {
              id: cheeseId,
              quantity: 0,
              name: item.customPizza.cheese.name,
            };
          }
          componentsToUpdate.cheeses[cheeseId].quantity += item.quantity;
        }

        // Update toppings inventory
        if (item.customPizza.toppings && item.customPizza.toppings.length > 0) {
          for (const topping of item.customPizza.toppings) {
            const toppingId = topping._id.toString();
            if (!componentsToUpdate.toppings[toppingId]) {
              componentsToUpdate.toppings[toppingId] = {
                id: toppingId,
                quantity: 0,
                name: topping.name,
                category: topping.category,
              };
            }
            componentsToUpdate.toppings[toppingId].quantity += item.quantity;
          }
        }
      }
    }

    // Update inventory in database and check thresholds
    const updatePromises = [];
    const thresholdAlerts = [];

    // Update bases
    for (const baseId in componentsToUpdate.bases) {
      const base = await PizzaBase.findById(baseId);
      if (base) {
        const newStock = Math.max(0, base.stock - componentsToUpdate.bases[baseId].quantity);
        base.stock = newStock;
        updatePromises.push(base.save());

        // Check threshold
        const threshold = parseInt(process.env.INVENTORY_THRESHOLD_BASE) || 20;
        if (newStock <= threshold) {
          thresholdAlerts.push({
            component: 'base',
            name: base.name,
            currentStock: newStock,
            threshold,
          });
        }
      }
    }

    // Update sauces
    for (const sauceId in componentsToUpdate.sauces) {
      const sauce = await PizzaSauce.findById(sauceId);
      if (sauce) {
        const newStock = Math.max(0, sauce.stock - componentsToUpdate.sauces[sauceId].quantity);
        sauce.stock = newStock;
        updatePromises.push(sauce.save());

        // Check threshold
        const threshold = parseInt(process.env.INVENTORY_THRESHOLD_SAUCE) || 15;
        if (newStock <= threshold) {
          thresholdAlerts.push({
            component: 'sauce',
            name: sauce.name,
            currentStock: newStock,
            threshold,
          });
        }
      }
    }

    // Update cheeses
    for (const cheeseId in componentsToUpdate.cheeses) {
      const cheese = await PizzaCheese.findById(cheeseId);
      if (cheese) {
        const newStock = Math.max(0, cheese.stock - componentsToUpdate.cheeses[cheeseId].quantity);
        cheese.stock = newStock;
        updatePromises.push(cheese.save());

        // Check threshold
        const threshold = parseInt(process.env.INVENTORY_THRESHOLD_CHEESE) || 15;
        if (newStock <= threshold) {
          thresholdAlerts.push({
            component: 'cheese',
            name: cheese.name,
            currentStock: newStock,
            threshold,
          });
        }
      }
    }

    // Update toppings
    for (const toppingId in componentsToUpdate.toppings) {
      const topping = await PizzaTopping.findById(toppingId);
      if (topping) {
        const newStock = Math.max(0, topping.stock - componentsToUpdate.toppings[toppingId].quantity);
        topping.stock = newStock;
        updatePromises.push(topping.save());

        // Check threshold based on category
        const threshold = topping.category === 'veggies'
          ? (parseInt(process.env.INVENTORY_THRESHOLD_VEGGIES) || 10)
          : (parseInt(process.env.INVENTORY_THRESHOLD_MEAT) || 10);

        if (newStock <= threshold) {
          thresholdAlerts.push({
            component: `topping (${topping.category})`,
            name: topping.name,
            currentStock: newStock,
            threshold,
          });
        }
      }
    }

    // Execute all updates
    await Promise.all(updatePromises);

    // Send threshold alerts
    for (const alert of thresholdAlerts) {
      try {
        await sendInventoryNotification(alert);
      } catch (err) {
        console.error('Inventory notification failed:', err);
      }
    }

    res.status(200).json({
      success: true,
      message: 'Inventory updated successfully',
      thresholdAlerts: thresholdAlerts.length > 0 ? thresholdAlerts : 'No threshold alerts',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get dashboard stats
// @route   GET /api/admin/dashboard
// @access  Private/Admin
exports.getDashboardStats = async (req, res) => {
  try {
    // Get total orders
    const totalOrders = await Order.countDocuments();

    // Get orders by status
    const ordersByStatus = await Order.aggregate([
      {
        $group: {
          _id: '$orderStatus',
          count: { $sum: 1 },
        },
      },
    ]);

    // Get total revenue
    const revenueData = await Order.aggregate([
      {
        $match: {
          paymentStatus: 'completed',
        },
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$totalAmount' },
        },
      },
    ]);

    const totalRevenue = revenueData.length > 0 ? revenueData[0].totalRevenue : 0;

    // Get total users
    const totalUsers = await User.countDocuments({ role: 'user' });

    // Get low inventory items
    const baseThreshold = parseInt(process.env.INVENTORY_THRESHOLD_BASE) || 20;
    const sauceThreshold = parseInt(process.env.INVENTORY_THRESHOLD_SAUCE) || 15;
    const cheeseThreshold = parseInt(process.env.INVENTORY_THRESHOLD_CHEESE) || 15;
    const veggiesThreshold = parseInt(process.env.INVENTORY_THRESHOLD_VEGGIES) || 10;
    const meatThreshold = parseInt(process.env.INVENTORY_THRESHOLD_MEAT) || 10;

    const lowBases = await PizzaBase.countDocuments({ stock: { $lte: baseThreshold } });
    const lowSauces = await PizzaSauce.countDocuments({ stock: { $lte: sauceThreshold } });
    const lowCheeses = await PizzaCheese.countDocuments({ stock: { $lte: cheeseThreshold } });
    const lowVeggies = await PizzaTopping.countDocuments({
      category: 'veggies',
      stock: { $lte: veggiesThreshold },
    });
    const lowMeat = await PizzaTopping.countDocuments({
      category: 'meat',
      stock: { $lte: meatThreshold },
    });

    // Get recent orders
    const recentOrders = await Order.find()
      .populate({
        path: 'user',
        select: 'name email',
      })
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      data: {
        totalOrders,
        ordersByStatus,
        totalRevenue,
        totalUsers,
        lowInventory: {
          bases: lowBases,
          sauces: lowSauces,
          cheeses: lowCheeses,
          veggies: lowVeggies,
          meat: lowMeat,
          total: lowBases + lowSauces + lowCheeses + lowVeggies + lowMeat,
        },
        recentOrders,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};