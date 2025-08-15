import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaPlus, FaEdit, FaTrash, FaStar } from 'react-icons/fa';

const PizzaManagement = () => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [currentPizza, setCurrentPizza] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    image: '',
    category: 'veg',
    isAvailable: true,
    isPopular: false
  });

  useEffect(() => {
    fetchPizzas();
  }, []);

  const fetchPizzas = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/api/pizzas');
      setPizzas(res.data);
    } catch (err) {
      console.error('Error fetching pizzas:', err);
      setError('Failed to fetch pizzas. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddPizza = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      image: '',
      category: 'veg',
      isAvailable: true,
      isPopular: false
    });
    setShowAddModal(true);
  };

  const handleEditPizza = (pizza) => {
    setCurrentPizza(pizza);
    setFormData({
      name: pizza.name,
      description: pizza.description,
      price: pizza.price,
      image: pizza.image || '',
      category: pizza.category,
      isAvailable: pizza.isAvailable,
      isPopular: pizza.isPopular
    });
    setShowEditModal(true);
  };

  const handleDeletePizza = async (pizzaId) => {
    if (!window.confirm('Are you sure you want to delete this pizza?')) {
      return;
    }

    try {
      await axios.delete(`/api/admin/pizzas/${pizzaId}`);
      
      // Update local state
      setPizzas(pizzas.filter(pizza => pizza._id !== pizzaId));
    } catch (err) {
      console.error('Error deleting pizza:', err);
      alert('Failed to delete pizza. Please try again.');
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmitAdd = async (e) => {
    e.preventDefault();
    
    try {
      const res = await axios.post('/api/admin/pizzas', formData);
      
      // Update local state
      setPizzas([...pizzas, res.data]);
      
      setShowAddModal(false);
    } catch (err) {
      console.error('Error adding pizza:', err);
      alert('Failed to add pizza. Please try again.');
    }
  };

  const handleSubmitEdit = async (e) => {
    e.preventDefault();
    
    try {
      const res = await axios.put(`/api/admin/pizzas/${currentPizza._id}`, formData);
      
      // Update local state
      setPizzas(pizzas.map(pizza => 
        pizza._id === currentPizza._id ? res.data : pizza
      ));
      
      setShowEditModal(false);
    } catch (err) {
      console.error('Error updating pizza:', err);
      alert('Failed to update pizza. Please try again.');
    }
  };

  const closeModal = () => {
    setShowAddModal(false);
    setShowEditModal(false);
    setCurrentPizza(null);
  };

  if (loading) {
    return (
      <div className="pizza-management-page">
        <div className="container">
          <div className="loading-spinner">Loading...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pizza-management-page">
        <div className="container">
          <div className="error-message">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="pizza-management-page">
      <div className="container">
        <div className="page-header">
          <h1>Pizza Management</h1>
          <button className="btn btn-primary" onClick={handleAddPizza}>
            <FaPlus /> Add New Pizza
          </button>
        </div>

        <div className="pizza-grid">
          {pizzas.length > 0 ? (
            pizzas.map((pizza) => (
              <div key={pizza._id} className={`pizza-card ${!pizza.isAvailable ? 'unavailable' : ''}`}>
                <div className="pizza-image">
                  <img src={pizza.image || '/images/pizza-placeholder.jpg'} alt={pizza.name} />
                  {pizza.isPopular && (
                    <div className="popular-badge">
                      <FaStar /> Popular
                    </div>
                  )}
                </div>
                <div className="pizza-content">
                  <h3 className="pizza-name">{pizza.name}</h3>
                  <p className="pizza-description">{pizza.description}</p>
                  <div className="pizza-meta">
                    <span className={`category-badge ${pizza.category}`}>
                      {pizza.category.charAt(0).toUpperCase() + pizza.category.slice(1)}
                    </span>
                    <span className="pizza-price">₹{pizza.price.toFixed(2)}</span>
                  </div>
                  <div className="availability-status">
                    {pizza.isAvailable ? (
                      <span className="available">Available</span>
                    ) : (
                      <span className="unavailable">Unavailable</span>
                    )}
                  </div>
                </div>
                <div className="pizza-actions">
                  <button 
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleEditPizza(pizza)}
                  >
                    <FaEdit /> Edit
                  </button>
                  <button 
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDeletePizza(pizza._id)}
                  >
                    <FaTrash /> Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="no-pizzas">
              <p>No pizzas found. Add some pizzas to get started!</p>
            </div>
          )}
        </div>

        {/* Add Pizza Modal */}
        {showAddModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h2>Add New Pizza</h2>
                <button className="close-btn" onClick={closeModal}>
                  &times;
                </button>
              </div>
              
              <div className="modal-body">
                <form onSubmit={handleSubmitAdd}>
                  <div className="form-group">
                    <label htmlFor="name">Pizza Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      required
                    ></textarea>
                  </div>

                  <div className="form-group">
                    <label htmlFor="price">Price (₹)</label>
                    <input
                      type="number"
                      id="price"
                      name="price"
                      min="0"
                      step="0.01"
                      value={formData.price}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="image">Image URL</label>
                    <input
                      type="text"
                      id="image"
                      name="image"
                      value={formData.image}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="category">Category</label>
                    <select
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="veg">Vegetarian</option>
                      <option value="non-veg">Non-Vegetarian</option>
                      <option value="specialty">Specialty</option>
                    </select>
                  </div>

                  <div className="form-check">
                    <input
                      type="checkbox"
                      id="isAvailable"
                      name="isAvailable"
                      checked={formData.isAvailable}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="isAvailable">Available</label>
                  </div>

                  <div className="form-check">
                    <input
                      type="checkbox"
                      id="isPopular"
                      name="isPopular"
                      checked={formData.isPopular}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="isPopular">Mark as Popular</label>
                  </div>

                  <div className="form-actions">
                    <button type="button" className="btn btn-secondary" onClick={closeModal}>
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      Add Pizza
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Edit Pizza Modal */}
        {showEditModal && currentPizza && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h2>Edit Pizza</h2>
                <button className="close-btn" onClick={closeModal}>
                  &times;
                </button>
              </div>
              
              <div className="modal-body">
                <form onSubmit={handleSubmitEdit}>
                  <div className="form-group">
                    <label htmlFor="edit-name">Pizza Name</label>
                    <input
                      type="text"
                      id="edit-name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="edit-description">Description</label>
                    <textarea
                      id="edit-description"
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      required
                    ></textarea>
                  </div>

                  <div className="form-group">
                    <label htmlFor="edit-price">Price (₹)</label>
                    <input
                      type="number"
                      id="edit-price"
                      name="price"
                      min="0"
                      step="0.01"
                      value={formData.price}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="edit-image">Image URL</label>
                    <input
                      type="text"
                      id="edit-image"
                      name="image"
                      value={formData.image}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="edit-category">Category</label>
                    <select
                      id="edit-category"
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="veg">Vegetarian</option>
                      <option value="non-veg">Non-Vegetarian</option>
                      <option value="specialty">Specialty</option>
                    </select>
                  </div>

                  <div className="form-check">
                    <input
                      type="checkbox"
                      id="edit-isAvailable"
                      name="isAvailable"
                      checked={formData.isAvailable}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="edit-isAvailable">Available</label>
                  </div>

                  <div className="form-check">
                    <input
                      type="checkbox"
                      id="edit-isPopular"
                      name="isPopular"
                      checked={formData.isPopular}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="edit-isPopular">Mark as Popular</label>
                  </div>

                  <div className="form-actions">
                    <button type="button" className="btn btn-secondary" onClick={closeModal}>
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      Update Pizza
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PizzaManagement;