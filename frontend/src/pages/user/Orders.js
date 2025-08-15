import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaEye, FaBoxOpen, FaTimesCircle } from 'react-icons/fa';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const res = await axios.get('/api/orders/my-orders');
        setOrders(res.data);
      } catch (err) {
        console.error('Error fetching orders:', err);
        setError('Failed to fetch orders. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedOrder(null);
  };

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm('Are you sure you want to cancel this order?')) {
      return;
    }

    try {
      await axios.post(`/api/orders/${orderId}/cancel`);
      
      // Update the order status in the local state
      setOrders(orders.map(order => {
        if (order._id === orderId) {
          return { ...order, status: 'cancelled' };
        }
        return order;
      }));

      if (selectedOrder && selectedOrder._id === orderId) {
        setSelectedOrder({ ...selectedOrder, status: 'cancelled' });
      }
    } catch (err) {
      console.error('Error cancelling order:', err);
      alert('Failed to cancel order. Please try again.');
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

  if (loading) {
    return (
      <div className="orders-page">
        <div className="container">
          <div className="loading-spinner">Loading...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders-page">
        <div className="container">
          <div className="error-message">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="container">
        <h1 className="orders-title">My Orders</h1>

        {orders.length === 0 ? (
          <div className="no-orders">
            <div className="no-orders-icon">
              <FaBoxOpen />
            </div>
            <h2>No Orders Found</h2>
            <p>You haven't placed any orders yet.</p>
            <Link to="/dashboard" className="btn btn-primary">
              Browse Pizzas
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order._id} className="order-card">
                <div className="order-header">
                  <div className="order-id">
                    <span className="label">Order ID:</span>
                    <span className="value">{order._id}</span>
                  </div>
                  <div className="order-date">
                    <span className="label">Date:</span>
                    <span className="value">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="order-info">
                  <div className="order-status">
                    <span className="label">Status:</span>
                    <span className={`status-badge ${getStatusClass(order.status)}`}>
                      {formatStatus(order.status)}
                    </span>
                  </div>
                  <div className="order-items">
                    <span className="label">Items:</span>
                    <span className="value">
                      {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>
                  <div className="order-total">
                    <span className="label">Total:</span>
                    <span className="value">₹{order.totalAmount.toFixed(2)}</span>
                  </div>
                </div>

                <div className="order-actions">
                  <button
                    className="btn btn-secondary"
                    onClick={() => handleViewOrder(order)}
                  >
                    <FaEye /> View Details
                  </button>
                  {(order.status === 'placed' || order.status === 'preparing') && (
                    <button
                      className="btn btn-danger"
                      onClick={() => handleCancelOrder(order._id)}
                    >
                      <FaTimesCircle /> Cancel Order
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Order Details Modal */}
        {showModal && selectedOrder && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h2>Order Details</h2>
                <button className="close-btn" onClick={handleCloseModal}>
                  &times;
                </button>
              </div>
              
              <div className="modal-body">
                <div className="order-details">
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
                    <span className="label">Delivery Address:</span>
                    <span className="value">{selectedOrder.shippingAddress}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Phone Number:</span>
                    <span className="value">{selectedOrder.phoneNumber}</span>
                  </div>
                </div>

                <div className="order-items-list">
                  <h3>Order Items</h3>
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
                      <div className="item-quantity">
                        <span>x{item.quantity}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-status-updates">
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

                <div className="order-total-summary">
                  <div className="total-row">
                    <span className="label">Total Amount:</span>
                    <span className="value">₹{selectedOrder.totalAmount.toFixed(2)}</span>
                  </div>
                </div>

                {(selectedOrder.status === 'placed' || selectedOrder.status === 'preparing') && (
                  <div className="modal-actions">
                    <button
                      className="btn btn-danger"
                      onClick={() => {
                        handleCancelOrder(selectedOrder._id);
                        handleCloseModal();
                      }}
                    >
                      <FaTimesCircle /> Cancel Order
                    </button>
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

export default Orders;