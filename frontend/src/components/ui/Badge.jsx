const variants = {
  default: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300',
  primary: 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300',
  secondary: 'bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300',
  success: 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300',
  warning: 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300',
  danger: 'bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300',
  xp: 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 font-semibold',
};

const sizes = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-xs',
  lg: 'px-3 py-1 text-sm',
};

export default function Badge({
  children,
  variant = 'default',
  size = 'md',
  className = '',
  ...props
}) {
  return (
    <span
      className={[
        'inline-flex items-center gap-1 rounded-full font-medium',
        variants[variant] || variants.default,
        sizes[size] || sizes.md,
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </span>
  );
}
