export default function Card({
  children,
  className = '',
  interactive = false,
  padding = true,
  ...props
}) {
  return (
    <div
      className={[
        'rounded-xl border',
        'bg-white dark:bg-gray-900',
        'border-gray-200 dark:border-gray-800',
        'shadow-card dark:shadow-card-dark',
        padding ? 'p-5' : '',
        interactive
          ? 'cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover dark:hover:shadow-card-dark-hover'
          : '',
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </div>
  );
}
