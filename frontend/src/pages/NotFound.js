import React from 'react';
import { Link } from 'react-router-dom';
import { FaPizzaSlice } from 'react-icons/fa';

const NotFound = () => {
  return (
    <div className="not-found-page">
      <div className="container">
        <div className="not-found-content">
          <div className="not-found-icon">
            <FaPizzaSlice />
          </div>
          <h1>404</h1>
          <h2>Page Not Found</h2>
          <p>Oops! The page you are looking for does not exist.</p>
          <p>It might have been moved or deleted.</p>
          <Link to="/" className="btn btn-primary">
            Go to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;