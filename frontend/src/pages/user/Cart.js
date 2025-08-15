import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CartContext from '../../context/CartContext';
import AuthContext from '../../context/AuthContext';
import { FaTrash, FaPlus, FaMinus, FaArrowLeft, FaShoppingCart } from 'react-icons/fa';

const Cart = () => {
  const { cartItems, totalPrice, removeFromCart, updateQuantity, clearCart } = useContext(CartContext);
  const { isAuthenticated, user } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const handleQuantityChange = (index, change) => {
    const newQuantity = cartItems[index].quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      updateQuantity(index, newQuantity);
    }
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/cart' } });
      return;
    }

    if (!user.address || !user.phone) {
      navigate('/profile', { state: { message: 'Please update your delivery address and phone number before checkout.' } });
      return;
    }

    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart">
            <div className="empty-cart-icon">
              <FaShoppingCart />
            </div>
            <h2>Your Cart is Empty</h2>
            <p>Looks like you haven't added any pizzas to your cart yet.</p>
            <Link to="/dashboard" className="btn btn-primary">
              Browse Pizzas
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1 className="cart-title">Your Cart</h1>
          <button className="btn btn-danger" onClick={clearCart}>
            Clear Cart
          </button>
        </div>

        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map((item, index) => (
              <div key={index} className="cart-item">
                <div className="item-image">
                  {item.isCustom ? (
                    <div className="custom-pizza-image">Custom Pizza</div>
                  ) : (
                    <img src={item.pizza.image} alt={item.pizza.name} />
                  )}
                </div>

                <div className="item-details">
                  <h3 className="item-name">
                    {item.isCustom ? 'Custom Pizza' : item.pizza.name}
                  </h3>
                  
                  {item.isCustom ? (
                    <div className="custom-details">
                      <p>
                        <strong>Base:</strong> {item.customPizza.base.name}
                      </p>
                      <p>
                        <strong>Sauce:</strong> {item.customPizza.sauce.name}
                      </p>
                      <p>
                        <strong>Cheese:</strong> {item.customPizza.cheese.name}
                      </p>
                      {item.customPizza.toppings.length > 0 && (
                        <p>
                          <strong>Toppings:</strong>{' '}
                          {item.customPizza.toppings
                            .map((topping) => topping.name)
                            .join(', ')}
                        </p>
                      )}
                    </div>
                  ) : (
                    <p className="item-description">{item.pizza.description}</p>
                  )}
                </div>

                <div className="item-quantity">
                  <button
                    className="quantity-btn"
                    onClick={() => handleQuantityChange(index, -1)}
                    disabled={item.quantity <= 1}
                  >
                    <FaMinus />
                  </button>
                  <span className="quantity-value">{item.quantity}</span>
                  <button
                    className="quantity-btn"
                    onClick={() => handleQuantityChange(index, 1)}
                    disabled={item.quantity >= 10}
                  >
                    <FaPlus />
                  </button>
                </div>

                <div className="item-price">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </div>

                <button
                  className="remove-item"
                  onClick={() => removeFromCart(index)}
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3 className="summary-title">Order Summary</h3>
            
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

            <button
              className="btn btn-primary btn-block"
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </button>

            <Link to="/dashboard" className="continue-shopping">
              <FaArrowLeft /> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;