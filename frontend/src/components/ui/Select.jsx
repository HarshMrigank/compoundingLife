import { forwardRef } from 'react';

const Select = forwardRef(
  ({ label, error, helpText, className = '', containerClassName = '', children, ...props }, ref) => {
    return (
      <div className={['flex flex-col gap-1', containerClassName].join(' ')}>
        {label && (
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
        )}
        <select
          ref={ref}
          className={[
            'input-base appearance-none cursor-pointer',
            error ? 'input-error' : '',
            className,
          ].join(' ')}
          {...props}
        >
          {children}
        </select>
        {error && (
          <p className="text-xs text-red-500 dark:text-red-400 mt-0.5">{error}</p>
        )}
        {helpText && !error && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{helpText}</p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';
export default Select;
