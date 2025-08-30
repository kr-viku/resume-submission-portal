import React from 'react';

interface FormFieldProps {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
  className?: string;
}

const FormField: React.FC<FormFieldProps> = ({
  label,
  required = false,
  error,
  children,
  className = ''
}) => {
  return (
    <div className={`form-field ${className} ${error ? 'has-error' : ''}`}>
      <label className="form-label">
        {label}
        {required && <span className="required-asterisk" aria-label="required">*</span>}
      </label>
      <div className="form-input-container">
        {children}
      </div>
    </div>
  );
};

export default FormField;
