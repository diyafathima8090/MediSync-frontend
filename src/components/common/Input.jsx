import React, { forwardRef } from 'react';

export const Input = forwardRef(({ label, error, className = '', ...props }, ref) => {
  return (
    <div className="w-full mb-4">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <input
        ref={ref}
        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-colors
          ${error ? 'border-danger-red focus:ring-danger-red/20' : 'border-gray-300 focus:border-primary-blue focus:ring-primary-blue/20'}
          disabled:bg-gray-100 disabled:cursor-not-allowed ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-danger-red">{error}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';
