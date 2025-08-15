import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { loadStripe } from '@stripe/stripe-js';
import CartContext from '../../context/CartContext';
import AuthContext from '../../context/AuthContext';
import { FaMapMarkerAlt, FaPhone, FaCreditCard, FaMoneyBill } from 'react-icons/fa';

const Checkout = () => {
  const { cartItems, totalPrice, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('stripe');
  const [address, setAddress] = useState(user?.address || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [orderNote, setOrderNote] = useState('');

  useEffect(() => {
    // Redirect to cart if cart is empty
    if (cartItems.length === 0) {
      navigate('/cart');
    }
  }, [cartItems, navigate]);

  const handlePlaceOrder = async () => {
    if (!address.trim()) {
      toast.error('Please provide a delivery address');
      return;
    }

    if (!phone.trim() || !/^[0-9]{10}$/.test(phone)) {
      toast.error('Please provide a valid 10-digit phone number');
      return;
    }

    try {
      setLoading(true);

      // Prepare order items
      const orderItems = cartItems.map(item => {
        if (item.isCustom) {
          return {
            isCustom: true,
            quantity: item.quantity,
            customPizza: {
              base: item.customPizza.base._id,
              sauce: item.customPizza.sauce._id,
              cheese: item.customPizza.cheese._id,
              toppings: item.customPizza.toppings.map(topping => topping._id)
            }
          };
        } else {
          return {
            isCustom: false,
            pizza: item.pizza._id,
            quantity: item.quantity
          };
        }
      });

      // Create order
      const orderData = {
        items: orderItems,
        shippingAddress: address,
        phoneNumber: phone,
        orderNote: orderNote,
        paymentMethod: paymentMethod
      };

      const response = await axios.post('/api/orders', orderData);
      const order = response.data;

      if (paymentMethod === 'stripe') {
        try {
          // Get Stripe publishable key
          const keyResponse = await axios.get('/api/payments/config');
          const stripePublishableKey = keyResponse.data.data.publishableKey;
          
          // Initialize Stripe
          const stripe = await loadStripe(stripePublishableKey);
          
          if (!stripe) {
            throw new Error('Failed to load Stripe');
          }
          
          // Prepare items for checkout session
          const items = cartItems.map(item => ({
            name: item.isCustom ? 'Custom Pizza' : item.pizza.name,
            description: item.isCustom ? 'Custom made pizza with selected ingredients' : '',
            price: item.price,
            quantity: item.quantity,
            isCustom: item.isCustom,
            image: item.isCustom ? null : item.pizza.image
          }));
          
          // Create checkout session
          const sessionResponse = await axios.post('/api/payments/create-checkout-session', {
            items,
            orderId: order.data._id
          });
          
          const { sessionId, url } = sessionResponse.data.data;
          
          // Redirect to Stripe Checkout
          if (url) {
            window.location.href = url;
          } else {
            // Fallback if URL is not provided
            const { error } = await stripe.redirectToCheckout({
              sessionId
            });
            
            if (error) {
              console.error('Stripe redirect error:', error);
              toast.error('Payment initialization failed. Please try again.');
            }
          }
        } catch (error) {
          console.error('Stripe session error:', error);
          toast.error('Failed to initialize payment. Please try again.');
        }
      } else {
        // For COD, just clear cart and redirect
        clearCart();
        navigate(`/order-success/${order._id}`);
      }
    } catch (error) {
      console.error('Order creation error:', error);
      toast.error('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <div className="container">
        <h1 className="checkout-title">Checkout</h1>

        <div className="checkout-content">
          <div className="checkout-form">
            <div className="form-section">
              <h3 className="section-title">Delivery Information</h3>
              
              <div className="form-group">
                <label htmlFor="address">
                  <FaMapMarkerAlt /> Delivery Address
                </label>
                <textarea
                  id="address"
                  className="form-control"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter your full delivery address"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">
                  <FaPhone /> Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="form-control"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter your 10-digit phone number"
                  pattern="[0-9]{10}"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="orderNote">Order Note (Optional)</label>
                <textarea
                  id="orderNote"
                  className="form-control"
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="Any special instructions for delivery"
                />
              </div>
            </div>

            <div className="form-section">
              <h3 className="section-title">Payment Method</h3>
              
              <div className="payment-options">
                <div className="payment-option">
                  <input
                    type="radio"
                    id="stripe"
                    name="paymentMethod"
                    value="stripe"
                    checked={paymentMethod === 'stripe'}
                    onChange={() => setPaymentMethod('stripe')}
                  />
                  <label htmlFor="stripe">
                    <FaCreditCard /> Pay Online (Stripe)
                  </label>
                </div>

                <div className="payment-option">
                  <input
                    type="radio"
                    id="cod"
                    name="paymentMethod"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                  />
                  <label htmlFor="cod">
                    <FaMoneyBill /> Cash on Delivery
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="order-summary">
            <h3 className="summary-title">Order Summary</h3>
            
            <div className="summary-items">
              {cartItems.map((item, index) => (
                <div key={index} className="summary-item">
                  <div className="item-info">
                    <span className="item-name">
                      {item.isCustom ? 'Custom Pizza' : item.pizza.name}
                    </span>
                    <span className="item-quantity">x{item.quantity}</span>
                  </div>
                  <span className="item-price">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="summary-totals">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{totalPrice.toFixed(2)}</span>
              </div>
              
              <div className="summary-row">
                <span>Delivery Fee</span>
                <span>₹50.00</span>
              </div>
              
              <div className="summary-row total">
                <span>Total</span>
                <span>₹{(totalPrice + 50).toFixed(2)}</span>
              </div>
            </div>

            <button
              className="btn btn-primary btn-block"
              onClick={handlePlaceOrder}
              disabled={loading}
            >
              {loading ? 'Processing...' : 'Place Order'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;