import React, { forwardRef } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Input = forwardRef(({ label, error, className, ...props }, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          {label}
        </label>
      )}
      <input
        ref={ref}
        className={twMerge(
          clsx(
            "w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition-all duration-200",
            "border-gray-300 dark:border-dark-600 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-brand-200 dark:focus:ring-brand-800",
            "placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-gray-100 bg-white dark:bg-dark-800",
            error && "border-red-500 dark:border-red-400 focus:border-red-500 focus:ring-red-200 dark:focus:ring-red-900",
            className
          )
        )}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400 animate-pulse">{error.message}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
