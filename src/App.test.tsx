import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders resume submission form', () => {
  render(<App />);
  const linkElement = screen.getByText(/Resume Submission Portal/i);
  expect(linkElement).toBeInTheDocument();
});

test('renders form with all required fields', () => {
  render(<App />);
  
  // Check for main form elements
  expect(screen.getByText(/Resume Submission/i)).toBeInTheDocument();
  expect(screen.getByText(/Submit Resume/i)).toBeInTheDocument();
  expect(screen.getByText(/Reset Form/i)).toBeInTheDocument();
  
  // Check for key form fields by placeholder text
  expect(screen.getByPlaceholderText(/Enter your full name/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/Enter your email address/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/Enter 10-digit phone number/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/Enter years of experience/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/Enter your key skills/i)).toBeInTheDocument();
  
  // Check for file upload area
  expect(screen.getByText(/Click to upload or drag and drop/i)).toBeInTheDocument();
});
