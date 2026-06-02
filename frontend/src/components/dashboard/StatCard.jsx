import Card from '../ui/Card.jsx';

export default function StatCard({ title, value, subtitle, icon: Icon, color = 'indigo', trend }) {
  const colorMap = {
    indigo: {
      icon: 'text-indigo-500',
      bg: 'bg-indigo-50 dark:bg-indigo-500/10',
    },
    emerald: {
      icon: 'text-emerald-500',
      bg: 'bg-emerald-50 dark:bg-emerald-500/10',
    },
    amber: {
      icon: 'text-amber-500',
      bg: 'bg-amber-50 dark:bg-amber-500/10',
    },
    violet: {
      icon: 'text-violet-500',
      bg: 'bg-violet-50 dark:bg-violet-500/10',
    },
    red: {
      icon: 'text-red-500',
      bg: 'bg-red-50 dark:bg-red-500/10',
    },
  };
  const c = colorMap[color] || colorMap.indigo;

  return (
    <Card className="flex-1 min-w-0">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
            {title}
          </p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 truncate">
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate">{subtitle}</p>
          )}
          {trend !== undefined && (
            <p className={`text-xs mt-1 font-medium ${trend >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
              {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}% vs last week
            </p>
          )}
        </div>
        {Icon && (
          <div className={`p-2.5 rounded-lg ${c.bg} flex-shrink-0`}>
            <Icon size={20} className={c.icon} />
          </div>
        )}
      </div>
    </Card>
  );
}
