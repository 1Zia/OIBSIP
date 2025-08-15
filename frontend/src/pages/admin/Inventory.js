import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaPlus, FaEdit, FaTrash, FaExclamationTriangle } from 'react-icons/fa';

const Inventory = () => {
  const [inventoryItems, setInventoryItems] = useState({
    bases: [],
    sauces: [],
    cheeses: [],
    toppings: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('bases');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    threshold: '',
    image: ''
  });

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      setLoading(true);
      const [basesRes, saucesRes, cheesesRes, toppingsRes] = await Promise.all([
        axios.get('/api/admin/inventory/bases'),
        axios.get('/api/admin/inventory/sauces'),
        axios.get('/api/admin/inventory/cheeses'),
        axios.get('/api/admin/inventory/toppings')
      ]);

      setInventoryItems({
        bases: basesRes.data,
        sauces: saucesRes.data,
        cheeses: cheesesRes.data,
        toppings: toppingsRes.data
      });
    } catch (err) {
      console.error('Error fetching inventory:', err);
      setError('Failed to fetch inventory items. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleAddItem = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      stock: '',
      threshold: '',
      image: ''
    });
    setShowAddModal(true);
  };

  const handleEditItem = (item) => {
    setCurrentItem(item);
    setFormData({
      name: item.name,
      description: item.description || '',
      price: item.price,
      stock: item.stock,
      threshold: item.threshold,
      image: item.image || ''
    });
    setShowEditModal(true);
  };

  const handleDeleteItem = async (itemId) => {
    if (!window.confirm('Are you sure you want to delete this item?')) {
      return;
    }

    try {
      await axios.delete(`/api/admin/inventory/${activeTab}/${itemId}`);
      
      // Update local state
      setInventoryItems({
        ...inventoryItems,
        [activeTab]: inventoryItems[activeTab].filter(item => item._id !== itemId)
      });
    } catch (err) {
      console.error('Error deleting item:', err);
      alert('Failed to delete item. Please try again.');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmitAdd = async (e) => {
    e.preventDefault();
    
    try {
      const res = await axios.post(`/api/admin/inventory/${activeTab}`, formData);
      
      // Update local state
      setInventoryItems({
        ...inventoryItems,
        [activeTab]: [...inventoryItems[activeTab], res.data]
      });
      
      setShowAddModal(false);
    } catch (err) {
      console.error('Error adding item:', err);
      alert('Failed to add item. Please try again.');
    }
  };

  const handleSubmitEdit = async (e) => {
    e.preventDefault();
    
    try {
      const res = await axios.put(`/api/admin/inventory/${activeTab}/${currentItem._id}`, formData);
      
      // Update local state
      setInventoryItems({
        ...inventoryItems,
        [activeTab]: inventoryItems[activeTab].map(item => 
          item._id === currentItem._id ? res.data : item
        )
      });
      
      setShowEditModal(false);
    } catch (err) {
      console.error('Error updating item:', err);
      alert('Failed to update item. Please try again.');
    }
  };

  const closeModal = () => {
    setShowAddModal(false);
    setShowEditModal(false);
    setCurrentItem(null);
  };

  if (loading) {
    return (
      <div className="inventory-page">
        <div className="container">
          <div className="loading-spinner">Loading...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="inventory-page">
        <div className="container">
          <div className="error-message">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="inventory-page">
      <div className="container">
        <div className="page-header">
          <h1>Inventory Management</h1>
          <button className="btn btn-primary" onClick={handleAddItem}>
            <FaPlus /> Add New Item
          </button>
        </div>

        <div className="inventory-tabs">
          <div className="tab-buttons">
            <button 
              className={`tab-button ${activeTab === 'bases' ? 'active' : ''}`}
              onClick={() => handleTabChange('bases')}
            >
              Bases
            </button>
            <button 
              className={`tab-button ${activeTab === 'sauces' ? 'active' : ''}`}
              onClick={() => handleTabChange('sauces')}
            >
              Sauces
            </button>
            <button 
              className={`tab-button ${activeTab === 'cheeses' ? 'active' : ''}`}
              onClick={() => handleTabChange('cheeses')}
            >
              Cheeses
            </button>
            <button 
              className={`tab-button ${activeTab === 'toppings' ? 'active' : ''}`}
              onClick={() => handleTabChange('toppings')}
            >
              Toppings
            </button>
          </div>

          <div className="tab-content">
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Description</th>
                    <th>Price (₹)</th>
                    <th>Stock</th>
                    <th>Threshold</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {inventoryItems[activeTab].length > 0 ? (
                    inventoryItems[activeTab].map((item) => (
                      <tr key={item._id} className={item.stock <= item.threshold ? 'low-stock' : ''}>
                        <td>
                          {item.name}
                          {item.stock <= item.threshold && (
                            <span className="low-stock-indicator" title="Low Stock">
                              <FaExclamationTriangle />
                            </span>
                          )}
                        </td>
                        <td>{item.description || '-'}</td>
                        <td>₹{item.price.toFixed(2)}</td>
                        <td className={item.stock <= item.threshold ? 'text-danger' : ''}>
                          {item.stock}
                        </td>
                        <td>{item.threshold}</td>
                        <td>
                          <div className="action-buttons">
                            <button 
                              className="btn btn-secondary btn-sm"
                              onClick={() => handleEditItem(item)}
                            >
                              <FaEdit /> Edit
                            </button>
                            <button 
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDeleteItem(item._id)}
                            >
                              <FaTrash /> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center">
                        No {activeTab} found. Add some items!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Add Item Modal */}
        {showAddModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h2>Add New {activeTab.slice(0, -1).charAt(0).toUpperCase() + activeTab.slice(0, -1).slice(1)}</h2>
                <button className="close-btn" onClick={closeModal}>
                  &times;
                </button>
              </div>
              
              <div className="modal-body">
                <form onSubmit={handleSubmitAdd}>
                  <div className="form-group">
                    <label htmlFor="name">Name</label>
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
                    <label htmlFor="stock">Stock</label>
                    <input
                      type="number"
                      id="stock"
                      name="stock"
                      min="0"
                      value={formData.stock}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="threshold">Threshold</label>
                    <input
                      type="number"
                      id="threshold"
                      name="threshold"
                      min="0"
                      value={formData.threshold}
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

                  <div className="form-actions">
                    <button type="button" className="btn btn-secondary" onClick={closeModal}>
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      Add Item
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Edit Item Modal */}
        {showEditModal && currentItem && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h2>Edit {currentItem.name}</h2>
                <button className="close-btn" onClick={closeModal}>
                  &times;
                </button>
              </div>
              
              <div className="modal-body">
                <form onSubmit={handleSubmitEdit}>
                  <div className="form-group">
                    <label htmlFor="edit-name">Name</label>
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
                    <label htmlFor="edit-stock">Stock</label>
                    <input
                      type="number"
                      id="edit-stock"
                      name="stock"
                      min="0"
                      value={formData.stock}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="edit-threshold">Threshold</label>
                    <input
                      type="number"
                      id="edit-threshold"
                      name="threshold"
                      min="0"
                      value={formData.threshold}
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

                  <div className="form-actions">
                    <button type="button" className="btn btn-secondary" onClick={closeModal}>
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      Update Item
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

export default Inventory;