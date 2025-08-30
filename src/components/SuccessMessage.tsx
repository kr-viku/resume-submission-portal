import React from 'react';
import './SuccessMessage.css';

interface SuccessMessageProps {
  onReset: () => void;
}

const SuccessMessage: React.FC<SuccessMessageProps> = ({ onReset }) => {
  return (
    <div className="success-page-container">
      <div className="success-container">
        <div className="success-content">
          <div className="success-icon-wrapper">
            <div className="success-icon">
              <svg
                width="80"
                height="80"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="12" cy="12" r="10" fill="#10B981" />
                <path
                  d="M9 12l2 2 4-4"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="success-icon-bg"></div>
          </div>
          
          <div className="success-text-content">
            <h2 className="success-title">🎉 Success!</h2>
            
            <p className="success-message">
              Your resume has been submitted successfully!
            </p>
            
            <p className="success-description">
              Thank you for your interest in joining our team. We have received your application and will review it carefully. Our HR team will get back to you within 2-3 business days.
            </p>
          </div>
          
          <div className="success-actions">
            <button
              onClick={onReset}
              className="btn btn-primary success-btn"
            >
              <span className="btn-icon">📝</span>
              Submit Another Resume
            </button>
          </div>
          
          <div className="success-timer">
            <div className="timer-dot"></div>
            <p>This message will automatically disappear in a few seconds...</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessMessage;
