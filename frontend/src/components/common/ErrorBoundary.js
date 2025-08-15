import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { FaExclamationTriangle } from 'react-icons/fa';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // You can log the error to an error reporting service
    console.error('ErrorBoundary caught an error', error, errorInfo);
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
  }

  render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return (
        <div className="error-boundary">
          <div className="container">
            <div className="error-content">
              <div className="error-icon">
                <FaExclamationTriangle />
              </div>
              <h1>Something went wrong</h1>
              <p>We're sorry, but there was an error loading this page.</p>
              {this.state.error && (
                <details className="error-details">
                  <summary>Error Details</summary>
                  <p>{this.state.error.toString()}</p>
                  <p>Component Stack:</p>
                  <pre>{this.state.errorInfo?.componentStack}</pre>
                </details>
              )}
              <div className="error-actions">
                <button 
                  className="btn btn-secondary" 
                  onClick={() => window.location.reload()}
                >
                  Reload Page
                </button>
                <Link to="/" className="btn btn-primary">
                  Go to Homepage
                </Link>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;