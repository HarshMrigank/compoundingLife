export default function ProgressBar({
  value = 0,
  max = 100,
  showLabel = false,
  label = '',
  size = 'md',
  color = 'primary',
  className = '',
  animate = true,
}) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  const heights = {
    xs: 'h-1',
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3',
    xl: 'h-4',
  };

  const colors = {
    primary: 'bg-gradient-to-r from-indigo-500 to-violet-500',
    success: 'bg-gradient-to-r from-emerald-400 to-emerald-500',
    xp: 'bg-gradient-to-r from-amber-400 to-amber-500',
    danger: 'bg-gradient-to-r from-red-400 to-red-500',
    indigo: 'bg-indigo-500',
    violet: 'bg-violet-500',
  };

  return (
    <div className={className}>
      {(showLabel || label) && (
        <div className="flex justify-between items-center mb-1">
          {label && (
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{label}</span>
          )}
          {showLabel && (
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
              {Math.round(percent)}%
            </span>
          )}
        </div>
      )}
      <div
        className={[
          'w-full rounded-full overflow-hidden',
          'bg-gray-200 dark:bg-gray-700',
          heights[size] || heights.md,
        ].join(' ')}
      >
        <div
          className={[
            'rounded-full',
            colors[color] || colors.primary,
            heights[size] || heights.md,
            animate ? 'transition-all duration-700 ease-out' : '',
          ].join(' ')}
          style={{ width: `${percent}%` }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
        />
      </div>
    </div>
  );
}
