import React, { useState, useEffect } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import axios from 'axios';
import { FaCheckCircle, FaBoxOpen, FaReceipt } from 'react-icons/fa';

const OrderSuccess = () => {
  const { orderId } = useParams();
  const location = useLocation();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Check for Stripe session ID in URL parameters
  const queryParams = new URLSearchParams(location.search);
  const sessionId = queryParams.get('session_id');

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`/api/orders/${orderId}`);
        setOrder(res.data);
        
        // If we have a Stripe session ID, we could verify the payment status here
        // This is optional as the webhook should handle payment confirmation
        if (sessionId) {
          console.log('Stripe session completed:', sessionId);
          // You could make an API call here to verify the payment if needed
        }
      } catch (err) {
        console.error('Error fetching order:', err);
        setError('Failed to fetch order details. Please check your orders page.');
      } finally {
        setLoading(false);
      }
    };

    if (orderId) {
      fetchOrder();
    }
  }, [orderId]);

  if (loading) {
    return (
      <div className="order-success-page">
        <div className="container">
          <div className="loading-spinner">Loading...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="order-success-page">
        <div className="container">
          <div className="error-message">{error}</div>
          <Link to="/orders" className="btn btn-primary">
            View My Orders
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="order-success-page">
      <div className="container">
        <div className="success-card">
          <div className="success-icon">
            <FaCheckCircle />
          </div>
          
          <h1 className="success-title">Order Placed Successfully!</h1>
          
          <p className="success-message">
            Thank you for your order. We've received your order and will begin processing it right away.
          </p>
          
          {order && (
            <div className="order-details">
              <div className="order-info">
                <h3>
                  <FaReceipt /> Order Information
                </h3>
                <p>
                  <strong>Order ID:</strong> {order._id}
                </p>
                <p>
                  <strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}
                </p>
                <p>
                  <strong>Total Amount:</strong> ₹{order.totalAmount.toFixed(2)}
                </p>
                <p>
                  <strong>Payment Method:</strong> {order.paymentMethod === 'stripe' ? 'Online Payment' : 'Cash on Delivery'}
                </p>
                <p>
                  <strong>Payment Status:</strong>{' '}
                  <span className={`status-badge ${order.paymentStatus}`}>
                    {order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1)}
                  </span>
                </p>
                <p>
                  <strong>Order Status:</strong>{' '}
                  <span className={`status-badge ${order.status}`}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </p>
              </div>

              <div className="delivery-info">
                <h3>
                  <FaBoxOpen /> Delivery Information
                </h3>
                <p>
                  <strong>Delivery Address:</strong> {order.shippingAddress}
                </p>
                <p>
                  <strong>Phone Number:</strong> {order.phoneNumber}
                </p>
                {order.orderNote && (
                  <p>
                    <strong>Order Note:</strong> {order.orderNote}
                  </p>
                )}
              </div>
            </div>
          )}

          <div className="success-actions">
            <Link to="/orders" className="btn btn-primary">
              View My Orders
            </Link>
            <Link to="/dashboard" className="btn btn-secondary">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;