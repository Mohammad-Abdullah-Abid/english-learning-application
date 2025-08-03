import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  icon,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block mb-2 text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-secondary">
            {icon}
          </div>
        )}
        <input
          className={`w-full px-4 py-2 ${
            icon ? 'pl-10' : ''
          } border rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all duration-200 ${
            error
              ? 'border-error focus:ring-error focus:border-error'
              : 'border-border'
          } ${className}`}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-sm text-error">{error}</p>}
    </div>
  );
};

export default Input;
