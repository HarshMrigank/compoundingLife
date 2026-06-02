import { forwardRef } from 'react';

const Input = forwardRef(
  (
    {
      label,
      error,
      helpText,
      className = '',
      containerClassName = '',
      leftIcon: LeftIcon,
      rightElement,
      ...props
    },
    ref
  ) => {
    return (
      <div className={['flex flex-col gap-1', containerClassName].join(' ')}>
        {label && (
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {label}
          </label>
        )}
        <div className="relative">
          {LeftIcon && (
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <LeftIcon size={16} className="text-gray-400" />
            </div>
          )}
          <input
            ref={ref}
            className={[
              'input-base',
              LeftIcon ? 'pl-9' : '',
              rightElement ? 'pr-10' : '',
              error ? 'input-error' : '',
              className,
            ].join(' ')}
            {...props}
          />
          {rightElement && (
            <div className="absolute inset-y-0 right-0 flex items-center pr-2">
              {rightElement}
            </div>
          )}
        </div>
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

Input.displayName = 'Input';
export default Input;
