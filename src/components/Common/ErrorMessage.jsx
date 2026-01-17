import React from 'react';
import '../../styles/Components.css';

const ErrorMessage = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="error-message">
      <span>{message}</span>
      {onClose && (
        <button onClick={onClose} className="close-btn">×</button>
      )}
    </div>
  );
};

export default ErrorMessage;

