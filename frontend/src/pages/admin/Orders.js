import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaEye, FaFilter, FaSearch } from 'react-icons/fa';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [ordersPerPage] = useState(10);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/api/admin/orders');
      setOrders(res.data);
    } catch (err) {
      console.error('Error fetching orders:', err);
      setError('Failed to fetch orders. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedOrder(null);
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await axios.put(`/api/admin/orders/${orderId}/status`, { status: newStatus });
      
      // Update the order status in the local state
      setOrders(orders.map(order => {
        if (order._id === orderId) {
          return { 
            ...order, 
            status: newStatus,
            statusUpdates: [
              ...order.statusUpdates,
              { status: newStatus, timestamp: new Date() }
            ]
          };
        }
        return order;
      }));

      if (selectedOrder && selectedOrder._id === orderId) {
        setSelectedOrder({
          ...selectedOrder,
          status: newStatus,
          statusUpdates: [
            ...selectedOrder.statusUpdates,
            { status: newStatus, timestamp: new Date() }
          ]
        });
      }
    } catch (err) {
      console.error('Error updating order status:', err);
      alert('Failed to update order status. Please try again.');
    }
  };

  const handleFilterChange = (e) => {
    setStatusFilter(e.target.value);
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const formatStatus = (status) => {
    switch (status) {
      case 'placed':
        return 'Placed';
      case 'preparing':
        return 'Preparing';
      case 'ready':
        return 'Ready';
      case 'out_for_delivery':
        return 'Out for Delivery';
      case 'delivered':
        return 'Delivered';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'placed':
        return 'status-placed';
      case 'preparing':
        return 'status-preparing';
      case 'ready':
        return 'status-ready';
      case 'out_for_delivery':
        return 'status-out-for-delivery';
      case 'delivered':
        return 'status-delivered';
      case 'cancelled':
        return 'status-cancelled';
      default:
        return '';
    }
  };

  // Filter and search orders
  const filteredOrders = orders.filter(order => {
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const matchesSearch = 
      searchTerm === '' || 
      order._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.phoneNumber.includes(searchTerm);
    
    return matchesStatus && matchesSearch;
  });

  // Pagination
  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = filteredOrders.slice(indexOfFirstOrder, indexOfLastOrder);
  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  if (loading) {
    return (
      <div className="admin-orders-page">
        <div className="container">
          <div className="loading-spinner">Loading...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-orders-page">
        <div className="container">
          <div className="error-message">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-orders-page">
      <div className="container">
        <h1 className="page-title">Manage Orders</h1>

        <div className="filters-container">
          <div className="search-container">
            <div className="search-input-wrapper">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search by order ID, customer name, email or phone"
                value={searchTerm}
                onChange={handleSearchChange}
                className="search-input"
              />
            </div>
          </div>

          <div className="filter-container">
            <div className="filter-icon-wrapper">
              <FaFilter className="filter-icon" />
              <select
                value={statusFilter}
                onChange={handleFilterChange}
                className="filter-select"
              >
                <option value="all">All Statuses</option>
                <option value="placed">Placed</option>
                <option value="preparing">Preparing</option>
                <option value="ready">Ready</option>
                <option value="out_for_delivery">Out for Delivery</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Items</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentOrders.length > 0 ? (
                currentOrders.map((order) => (
                  <tr key={order._id}>
                    <td>{order._id.substring(0, 8)}...</td>
                    <td>
                      <div>{order.user.name}</div>
                      <div className="text-muted small">{order.user.email}</div>
                    </td>
                    <td>
                      {new Date(order.createdAt).toLocaleDateString()}
                      <div className="text-muted small">
                        {new Date(order.createdAt).toLocaleTimeString()}
                      </div>
                    </td>
                    <td>{order.items.length}</td>
                    <td>₹{order.totalAmount.toFixed(2)}</td>
                    <td>
                      <div>{order.paymentMethod === 'razorpay' ? 'Online' : 'COD'}</div>
                      <div className={`payment-status ${order.paymentStatus}`}>
                        {order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1)}
                      </div>
                    </td>
                    <td>
                      <span className={`status-badge ${getStatusClass(order.status)}`}>
                        {formatStatus(order.status)}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleViewOrder(order)}
                      >
                        <FaEye /> View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center">
                    No orders found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {filteredOrders.length > 0 && (
          <div className="pagination">
            <button
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
              className="pagination-button"
            >
              Previous
            </button>
            
            <div className="pagination-info">
              Page {currentPage} of {totalPages}
            </div>
            
            <button
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="pagination-button"
            >
              Next
            </button>
          </div>
        )}

        {/* Order Details Modal */}
        {showModal && selectedOrder && (
          <div className="modal-overlay">
            <div className="modal-content modal-lg">
              <div className="modal-header">
                <h2>Order Details</h2>
                <button className="close-btn" onClick={handleCloseModal}>
                  &times;
                </button>
              </div>
              
              <div className="modal-body">
                <div className="order-details-grid">
                  <div className="order-info-section">
                    <h3>Order Information</h3>
                    <div className="detail-row">
                      <span className="label">Order ID:</span>
                      <span className="value">{selectedOrder._id}</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Date:</span>
                      <span className="value">
                        {new Date(selectedOrder.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Status:</span>
                      <span className={`status-badge ${getStatusClass(selectedOrder.status)}`}>
                        {formatStatus(selectedOrder.status)}
                      </span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Payment Method:</span>
                      <span className="value">
                        {selectedOrder.paymentMethod === 'razorpay' ? 'Online Payment' : 'Cash on Delivery'}
                      </span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Payment Status:</span>
                      <span className={`status-badge ${selectedOrder.paymentStatus}`}>
                        {selectedOrder.paymentStatus.charAt(0).toUpperCase() + selectedOrder.paymentStatus.slice(1)}
                      </span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Total Amount:</span>
                      <span className="value">₹{selectedOrder.totalAmount.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="customer-info-section">
                    <h3>Customer Information</h3>
                    <div className="detail-row">
                      <span className="label">Name:</span>
                      <span className="value">{selectedOrder.user.name}</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Email:</span>
                      <span className="value">{selectedOrder.user.email}</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Phone:</span>
                      <span className="value">{selectedOrder.phoneNumber}</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Delivery Address:</span>
                      <span className="value">{selectedOrder.shippingAddress}</span>
                    </div>
                    {selectedOrder.orderNotes && (
                      <div className="detail-row">
                        <span className="label">Order Notes:</span>
                        <span className="value">{selectedOrder.orderNotes}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="order-items-section">
                  <h3>Order Items</h3>
                  <div className="order-items-list">
                    {selectedOrder.items.map((item, index) => (
                      <div key={index} className="order-item">
                        <div className="item-info">
                          {item.isCustom ? (
                            <div className="custom-pizza-details">
                              <h4>Custom Pizza</h4>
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
                            <div className="standard-pizza-details">
                              <h4>{item.pizza.name}</h4>
                              <p>{item.pizza.description}</p>
                            </div>
                          )}
                        </div>
                        <div className="item-price-qty">
                          <div className="item-price">₹{item.price.toFixed(2)}</div>
                          <div className="item-quantity">x{item.quantity}</div>
                          <div className="item-total">₹{(item.price * item.quantity).toFixed(2)}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="order-status-section">
                  <h3>Status Updates</h3>
                  <div className="status-timeline">
                    {selectedOrder.statusUpdates.map((update, index) => (
                      <div key={index} className="status-update">
                        <div className="status-dot"></div>
                        <div className="status-info">
                          <div className="status-text">
                            {formatStatus(update.status)}
                          </div>
                          <div className="status-time">
                            {new Date(update.timestamp).toLocaleString()}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {selectedOrder.status !== 'delivered' && selectedOrder.status !== 'cancelled' && (
                  <div className="update-status-section">
                    <h3>Update Order Status</h3>
                    <div className="status-buttons">
                      {selectedOrder.status === 'placed' && (
                        <button
                          className="btn btn-primary"
                          onClick={() => handleStatusChange(selectedOrder._id, 'preparing')}
                        >
                          Mark as Preparing
                        </button>
                      )}
                      
                      {selectedOrder.status === 'preparing' && (
                        <button
                          className="btn btn-primary"
                          onClick={() => handleStatusChange(selectedOrder._id, 'ready')}
                        >
                          Mark as Ready
                        </button>
                      )}
                      
                      {selectedOrder.status === 'ready' && (
                        <button
                          className="btn btn-primary"
                          onClick={() => handleStatusChange(selectedOrder._id, 'out_for_delivery')}
                        >
                          Mark as Out for Delivery
                        </button>
                      )}
                      
                      {selectedOrder.status === 'out_for_delivery' && (
                        <button
                          className="btn btn-success"
                          onClick={() => handleStatusChange(selectedOrder._id, 'delivered')}
                        >
                          Mark as Delivered
                        </button>
                      )}
                      
                      {(selectedOrder.status === 'placed' || selectedOrder.status === 'preparing') && (
                        <button
                          className="btn btn-danger"
                          onClick={() => handleStatusChange(selectedOrder._id, 'cancelled')}
                        >
                          Cancel Order
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;