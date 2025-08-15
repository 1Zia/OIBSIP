import React from 'react';
import { FaPizzaSlice } from 'react-icons/fa';

const Loading = ({ message = 'Loading...' }) => {
  return (
    <div className="loading-container">
      <div className="loading-spinner">
        <FaPizzaSlice className="spinning-pizza" />
      </div>
      <p className="loading-message">{message}</p>
    </div>
  );
};

export default Loading;