import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import CartContext from '../../context/CartContext';
import { FaArrowRight, FaPlus, FaMinus, FaShoppingCart } from 'react-icons/fa';

const CustomizePizza = () => {
  const { addToCart } = useContext(CartContext);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Pizza components
  const [bases, setBases] = useState([]);
  const [sauces, setSauces] = useState([]);
  const [cheeses, setCheeses] = useState([]);
  const [toppings, setToppings] = useState([]);
  
  // Selected components
  const [selectedBase, setSelectedBase] = useState(null);
  const [selectedSauce, setSelectedSauce] = useState(null);
  const [selectedCheese, setSelectedCheese] = useState(null);
  const [selectedToppings, setSelectedToppings] = useState([]);
  
  // Current step in customization process
  const [currentStep, setCurrentStep] = useState(1);
  
  // Quantity and price
  const [quantity, setQuantity] = useState(1);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    const fetchComponents = async () => {
      try {
        setLoading(true);
        const res = await axios.get('/api/pizzas/components');
        
        // Filter only available components
        setBases(res.data.bases.filter(base => base.isAvailable));
        setSauces(res.data.sauces.filter(sauce => sauce.isAvailable));
        setCheeses(res.data.cheeses.filter(cheese => cheese.isAvailable));
        setToppings(res.data.toppings.filter(topping => topping.isAvailable));
        
        // Set default selections
        if (res.data.bases.length > 0) setSelectedBase(res.data.bases[0]);
        if (res.data.sauces.length > 0) setSelectedSauce(res.data.sauces[0]);
        if (res.data.cheeses.length > 0) setSelectedCheese(res.data.cheeses[0]);
      } catch (err) {
        setError('Failed to fetch pizza components. Please try again later.');
        console.error('Error fetching pizza components:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchComponents();
  }, []);

  // Calculate total price whenever selections change
  useEffect(() => {
    let price = 0;
    
    if (selectedBase) price += selectedBase.price;
    if (selectedSauce) price += selectedSauce.price;
    if (selectedCheese) price += selectedCheese.price;
    
    selectedToppings.forEach(topping => {
      price += topping.price;
    });
    
    setTotalPrice(price * quantity);
  }, [selectedBase, selectedSauce, selectedCheese, selectedToppings, quantity]);

  const handleToppingToggle = (topping) => {
    const isSelected = selectedToppings.some(t => t._id === topping._id);
    
    if (isSelected) {
      setSelectedToppings(selectedToppings.filter(t => t._id !== topping._id));
    } else {
      setSelectedToppings([...selectedToppings, topping]);
    }
  };

  const handleQuantityChange = (value) => {
    const newQuantity = quantity + value;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    if (!selectedBase || !selectedSauce || !selectedCheese) {
      toast.error('Please select all required components');
      return;
    }

    const customPizza = {
      base: selectedBase,
      sauce: selectedSauce,
      cheese: selectedCheese,
      toppings: selectedToppings,
    };

    const cartItem = {
      customPizza,
      quantity,
      price: totalPrice / quantity,
      isCustom: true,
    };

    addToCart(cartItem);
    toast.success('Custom pizza added to cart!');
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  if (loading) {
    return (
      <div className="customize-page">
        <div className="container">
          <div className="loading-spinner">Loading...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="customize-page">
        <div className="container">
          <div className="error-message">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="customize-page">
      <div className="container">
        <div className="customize-header">
          <h1 className="customize-title">Customize Your Pizza</h1>
          <p className="customize-subtitle">Create your perfect pizza in 4 simple steps</p>
        </div>

        <div className="customize-progress">
          <div className={`progress-step ${currentStep >= 1 ? 'active' : ''}`}>1. Base</div>
          <div className={`progress-step ${currentStep >= 2 ? 'active' : ''}`}>2. Sauce</div>
          <div className={`progress-step ${currentStep >= 3 ? 'active' : ''}`}>3. Cheese</div>
          <div className={`progress-step ${currentStep >= 4 ? 'active' : ''}`}>4. Toppings</div>
        </div>

        <div className="customize-content">
          {currentStep === 1 && (
            <div className="customize-section">
              <h2 className="section-title">Choose Your Base</h2>
              <div className="component-grid">
                {bases.map((base) => (
                  <div
                    key={base._id}
                    className={`component-card ${selectedBase?._id === base._id ? 'selected' : ''}`}
                    onClick={() => setSelectedBase(base)}
                  >
                    <div className="component-image">
                      <img src={base.image} alt={base.name} />
                    </div>
                    <div className="component-details">
                      <h3 className="component-name">{base.name}</h3>
                      <p className="component-description">{base.description}</p>
                      <p className="component-price">₹{base.price.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="customize-section">
              <h2 className="section-title">Choose Your Sauce</h2>
              <div className="component-grid">
                {sauces.map((sauce) => (
                  <div
                    key={sauce._id}
                    className={`component-card ${selectedSauce?._id === sauce._id ? 'selected' : ''}`}
                    onClick={() => setSelectedSauce(sauce)}
                  >
                    <div className="component-image">
                      <img src={sauce.image} alt={sauce.name} />
                    </div>
                    <div className="component-details">
                      <h3 className="component-name">{sauce.name}</h3>
                      <p className="component-description">{sauce.description}</p>
                      <p className="component-price">₹{sauce.price.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="customize-section">
              <h2 className="section-title">Choose Your Cheese</h2>
              <div className="component-grid">
                {cheeses.map((cheese) => (
                  <div
                    key={cheese._id}
                    className={`component-card ${selectedCheese?._id === cheese._id ? 'selected' : ''}`}
                    onClick={() => setSelectedCheese(cheese)}
                  >
                    <div className="component-image">
                      <img src={cheese.image} alt={cheese.name} />
                    </div>
                    <div className="component-details">
                      <h3 className="component-name">{cheese.name}</h3>
                      <p className="component-description">{cheese.description}</p>
                      <p className="component-price">₹{cheese.price.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="customize-section">
              <h2 className="section-title">Choose Your Toppings</h2>
              <p className="section-subtitle">Select multiple toppings (optional)</p>
              <div className="component-grid">
                {toppings.map((topping) => {
                  const isSelected = selectedToppings.some(t => t._id === topping._id);
                  return (
                    <div
                      key={topping._id}
                      className={`component-card ${isSelected ? 'selected' : ''}`}
                      onClick={() => handleToppingToggle(topping)}
                    >
                      <div className="component-image">
                        <img src={topping.image} alt={topping.name} />
                      </div>
                      <div className="component-details">
                        <h3 className="component-name">{topping.name}</h3>
                        <p className="component-description">{topping.description}</p>
                        <p className="component-price">₹{topping.price.toFixed(2)}</p>
                      </div>
                      <div className="topping-selected">
                        {isSelected ? 'Selected' : 'Add'}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="customize-summary">
          <div className="summary-details">
            <h3 className="summary-title">Your Custom Pizza</h3>
            <div className="summary-items">
              <div className="summary-item">
                <span className="item-label">Base:</span>
                <span className="item-value">{selectedBase?.name || 'Not selected'}</span>
              </div>
              <div className="summary-item">
                <span className="item-label">Sauce:</span>
                <span className="item-value">{selectedSauce?.name || 'Not selected'}</span>
              </div>
              <div className="summary-item">
                <span className="item-label">Cheese:</span>
                <span className="item-value">{selectedCheese?.name || 'Not selected'}</span>
              </div>
              <div className="summary-item">
                <span className="item-label">Toppings:</span>
                <span className="item-value">
                  {selectedToppings.length > 0
                    ? selectedToppings.map(t => t.name).join(', ')
                    : 'None'}
                </span>
              </div>
            </div>
            <div className="quantity-control">
              <span className="quantity-label">Quantity:</span>
              <div className="quantity-buttons">
                <button
                  className="quantity-btn"
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                >
                  <FaMinus />
                </button>
                <span className="quantity-value">{quantity}</span>
                <button
                  className="quantity-btn"
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= 10}
                >
                  <FaPlus />
                </button>
              </div>
            </div>
            <div className="summary-total">
              <span className="total-label">Total Price:</span>
              <span className="total-value">₹{totalPrice.toFixed(2)}</span>
            </div>
          </div>

          <div className="summary-actions">
            {currentStep > 1 && (
              <button className="btn btn-secondary" onClick={prevStep}>
                Previous Step
              </button>
            )}
            
            {currentStep < 4 ? (
              <button className="btn btn-primary" onClick={nextStep}>
                Next Step <FaArrowRight />
              </button>
            ) : (
              <button className="btn btn-primary" onClick={handleAddToCart}>
                <FaShoppingCart /> Add to Cart
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomizePizza;