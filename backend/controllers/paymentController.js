const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// @desc    Create Stripe checkout session
// @route   POST /api/payments/create-checkout-session
// @access  Private
exports.createCheckoutSession = async (req, res) => {
  try {
    const { items, orderId } = req.body;

    if (!items || items.length === 0 || !orderId) {
      return res.status(400).json({
        success: false,
        message: 'Please provide items and orderId',
      });
    }

    // Format line items for Stripe
    const lineItems = items.map(item => {
      return {
        price_data: {
          currency: 'inr',
          product_data: {
            name: item.isCustom ? 'Custom Pizza' : item.name,
            description: item.isCustom ? 'Custom made pizza with selected ingredients' : item.description || 'Delicious pizza',
            images: item.image ? [item.image] : [],
          },
          unit_amount: Math.round(item.price * 100), // Stripe expects amount in smallest currency unit (paise for INR)
        },
        quantity: item.quantity,
      };
    });

    // Add delivery fee
    lineItems.push({
      price_data: {
        currency: 'inr',
        product_data: {
          name: 'Delivery Fee',
          description: 'Standard delivery fee',
        },
        unit_amount: 5000, // ₹50 in paise
      },
      quantity: 1,
    });

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${req.headers.origin}/order-success/${orderId}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.origin}/checkout?canceled=true`,
      metadata: {
        orderId: orderId,
      },
    });

    res.status(200).json({
      success: true,
      data: {
        sessionId: session.id,
        url: session.url,
      },
    });
  } catch (error) {
    console.error('Stripe session error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Verify Stripe payment (webhook)
// @route   POST /api/payments/webhook
// @access  Public
exports.stripeWebhook = async (req, res) => {
  const signature = req.headers['stripe-signature'];
  let event;

  try {
    // Verify webhook signature
    event = stripe.webhooks.constructEvent(
      req.body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (error) {
    console.error('Webhook signature verification failed:', error.message);
    return res.status(400).send(`Webhook Error: ${error.message}`);
  }

  // Handle the event
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const orderId = session.metadata.orderId;

    // Update order status in your database
    // This would typically call a function to update the order status
    // For example: await updateOrderPaymentStatus(orderId, 'paid');
    
    console.log(`Payment for order ${orderId} was successful!`);
  }

  // Return a 200 response to acknowledge receipt of the event
  res.status(200).json({ received: true });
};

// @desc    Get Stripe publishable key
// @route   GET /api/payments/config
// @access  Private
exports.getStripeConfig = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: {
        publishableKey: process.env.STRIPE_PUBLISHABLE_KEY || process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};