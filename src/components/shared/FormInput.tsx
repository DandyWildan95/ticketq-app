'use client';

import { forwardRef } from 'react';

interface FormInputProps {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'email' | 'tel' | 'date';
  required?: boolean;
  error?: boolean;
  className?: string;
  pattern?: string;
  maxLength?: number;
  tooltip?: string;
  disabled?: boolean;
  prefixSelect?: {
    value: string;
    onChange: (value: string) => void;
    options: { value: string; label: string }[];
    disabled?: boolean;
  };
}

const FormInput = forwardRef<HTMLInputElement, FormInputProps>(({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  required = false,
  error = false,
  className = '',
  pattern,
  maxLength,
  tooltip,
  disabled = false,
  prefixSelect
}, ref) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let newValue = e.target.value;
    
    // Handle phone number input (numbers only)
    if (type === 'tel') {
      newValue = newValue.replace(/[^0-9]/g, '');
    }
    
    onChange(newValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Prevent non-numeric input for phone fields
    if (type === 'tel' && !/[0-9]/.test(e.key) && 
        !['Backspace', 'Delete', 'Tab', 'Escape', 'Enter', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
      e.preventDefault();
    }
  };

  return (
    <div className={`mb-4 md:mb-6 ${className}`}>
      {/* Mobile: Stack vertically, Desktop: Side by side */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-6">
        <label className={`text-sm md:text-xl lg:text-2xl font-semibold leading-tight transition-colors duration-200 ${
          error ? 'text-red-500' : 'text-black'
        }`}>
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        <div className="relative w-full md:w-[500px] group">
          {prefixSelect ? (
            <div className="flex">
              {/* Prefix Select Dropdown */}
              <select
                value={prefixSelect.value}
                onChange={(e) => prefixSelect.onChange(e.target.value)}
                disabled={prefixSelect.disabled || disabled}
                className={`
                  h-12 md:h-[60px] px-3 md:px-4 py-2 
                  bg-white border-2 border-r-0 rounded-l-lg md:rounded-l-[10px] rounded-r-none
                  text-base md:text-xl lg:text-2xl font-semibold
                  focus:outline-none transition-all duration-200
                  ${disabled || prefixSelect.disabled ? 'bg-gray-100 cursor-not-allowed' : ''}
                  ${error 
                    ? 'border-red-500 text-red-600 bg-red-50' 
                    : 'border-gray-border text-black focus:border-primary-blue'
                  }
                `}
              >
                {prefixSelect.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {/* Main Input Field */}
              <input
                ref={ref}
                type={type}
                value={value}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                pattern={pattern}
                maxLength={maxLength}
                disabled={disabled}
                className={`
                  flex-1 h-12 md:h-[60px] px-3 md:px-4 py-2 
                  bg-white border-2 rounded-r-lg md:rounded-r-[10px] rounded-l-none
                  text-base md:text-xl lg:text-2xl font-semibold
                  focus:outline-none transition-all duration-200
                  ${disabled ? 'bg-gray-100 cursor-not-allowed' : ''}
                  ${error 
                    ? 'border-red-500 text-red-600 bg-red-50' 
                    : 'border-gray-border text-black focus:border-primary-blue'
                  }
                `}
              />
            </div>
          ) : (
            <input
              ref={ref}
              type={type}
              value={value}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              pattern={pattern}
              maxLength={maxLength}
              disabled={disabled}
              className={`
                w-full h-12 md:h-[60px] px-3 md:px-4 py-2 
                bg-white border-2 rounded-lg md:rounded-[10px]
                text-base md:text-xl lg:text-2xl font-semibold
                focus:outline-none transition-all duration-200
                ${disabled ? 'bg-gray-100 cursor-not-allowed' : ''}
                ${error 
                  ? 'border-red-500 text-red-600 bg-red-50' 
                  : 'border-gray-border text-black focus:border-primary-blue'
                }
              `}
            />
          )}
          {error && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <div className="w-5 h-5 md:w-6 md:h-6 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs md:text-sm font-bold">!</span>
              </div>
            </div>
          )}
          {/* Tooltip for input field */}
          {tooltip && (
            <div className="absolute left-0 top-full mt-2 bg-gray-800 text-white text-xs rounded px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-50 whitespace-nowrap shadow-lg">
              {tooltip}
              <div className="absolute -top-1 left-2 w-2 h-2 bg-gray-800 transform rotate-45"></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

FormInput.displayName = 'FormInput';

export default FormInput;
