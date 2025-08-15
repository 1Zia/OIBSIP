import React, { createContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalItems, setTotalItems] = useState(0);

  // Load cart from localStorage on initial render
  useEffect(() => {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      const parsedCart = JSON.parse(storedCart);
      setCartItems(parsedCart);
    }
  }, []);

  // Update localStorage and calculate totals whenever cartItems changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
    calculateTotals();
  }, [cartItems]);

  // Calculate total price and items
  const calculateTotals = () => {
    const { total, items } = cartItems.reduce(
      (acc, item) => {
        acc.total += item.price * item.quantity;
        acc.items += item.quantity;
        return acc;
      },
      { total: 0, items: 0 }
    );

    setTotalPrice(total);
    setTotalItems(items);
  };

  // Add item to cart
  const addToCart = (item) => {
    const existingItemIndex = cartItems.findIndex(
      (cartItem) => {
        if (item.isCustom && cartItem.isCustom) {
          // For custom pizzas, compare each component
          return (
            cartItem.customPizza.base._id === item.customPizza.base._id &&
            cartItem.customPizza.sauce._id === item.customPizza.sauce._id &&
            cartItem.customPizza.cheese._id === item.customPizza.cheese._id &&
            JSON.stringify(cartItem.customPizza.toppings.sort()) === 
            JSON.stringify(item.customPizza.toppings.sort())
          );
        } else {
          // For regular pizzas, just compare the pizza ID
          return !item.isCustom && !cartItem.isCustom && cartItem.pizza._id === item.pizza._id;
        }
      }
    );

    if (existingItemIndex !== -1) {
      // Item exists, update quantity
      const updatedCartItems = [...cartItems];
      updatedCartItems[existingItemIndex].quantity += item.quantity;
      setCartItems(updatedCartItems);
      toast.info('Item quantity updated in cart');
    } else {
      // Item doesn't exist, add to cart
      setCartItems([...cartItems, item]);
      toast.success('Item added to cart');
    }
  };

  // Remove item from cart
  const removeFromCart = (index) => {
    const updatedCartItems = cartItems.filter((_, i) => i !== index);
    setCartItems(updatedCartItems);
    toast.info('Item removed from cart');
  };

  // Update item quantity
  const updateQuantity = (index, quantity) => {
    if (quantity < 1) return;

    const updatedCartItems = [...cartItems];
    updatedCartItems[index].quantity = quantity;
    setCartItems(updatedCartItems);
  };

  // Clear cart
  const clearCart = () => {
    setCartItems([]);
    toast.info('Cart cleared');
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        totalPrice,
        totalItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;