import { forwardRef } from 'react';

const Textarea = forwardRef(
  ({ label, error, helpText, className = '', containerClassName = '', rows = 3, ...props }, ref) => {
    return (
      <div className={['flex flex-col gap-1', containerClassName].join(' ')}>
        {label && (
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
        )}
        <textarea
          ref={ref}
          rows={rows}
          className={[
            'input-base resize-none',
            error ? 'input-error' : '',
            className,
          ].join(' ')}
          {...props}
        />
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

Textarea.displayName = 'Textarea';
export default Textarea;
