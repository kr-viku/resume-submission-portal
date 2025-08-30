import React from 'react';
import { GenderOption } from '../types/formTypes';

interface RadioGroupProps {
  name: string;
  options: GenderOption[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

const RadioGroup: React.FC<RadioGroupProps> = ({
  name,
  options,
  value,
  onChange,
  error
}) => {
  return (
    <div className="radio-group" role="radiogroup" aria-describedby={error ? `${name}-error` : undefined}>
      {options.map((option) => (
        <label key={option.value} className="radio-option">
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={(e) => onChange(e.target.value)}
            className="radio-input"
            aria-describedby={error ? `${name}-error` : undefined}
          />
          <span className="radio-label">{option.label}</span>
        </label>
      ))}
      {error && (
        <span id={`${name}-error`} className="error-message" role="alert">
          {error}
        </span>
      )}
    </div>
  );
};

export default RadioGroup;
