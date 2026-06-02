import { getCompletionHistory } from '../../utils/streakUtils.js';
import { formatShortDate } from '../../utils/dateUtils.js';

export default function CompletionHeatmap({ completedDates = [], days = 30 }) {
  const history = getCompletionHistory(completedDates, days);

  // Split into weeks
  const weeks = [];
  for (let i = 0; i < history.length; i += 7) {
    weeks.push(history.slice(i, i + 7));
  }

  const totalCompleted = history.filter((d) => d.completed).length;
  const completionRate = Math.round((totalCompleted / history.length) * 100);

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
          Last {days} days
        </span>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {totalCompleted}/{history.length} days · {completionRate}%
        </span>
      </div>
      <div className="flex gap-1 flex-wrap">
        {history.map((day) => (
          <div
            key={day.date}
            title={`${day.date}: ${day.completed ? 'Completed' : 'Missed'}`}
            className={[
              'w-6 h-6 rounded-sm transition-colors cursor-default',
              day.completed
                ? 'bg-indigo-500 hover:bg-indigo-400'
                : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700',
            ].join(' ')}
          />
        ))}
      </div>
      <div className="flex items-center justify-end gap-2 mt-2">
        <span className="text-xs text-gray-400 dark:text-gray-500">Less</span>
        <div className="flex gap-1">
          {[0, 0.25, 0.5, 0.75, 1].map((opacity, i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-sm"
              style={{
                backgroundColor: opacity === 0
                  ? undefined
                  : `rgba(99,102,241,${opacity})`,
                backgroundColor: opacity === 0
                  ? 'rgb(243 244 246)'
                  : `rgba(99,102,241,${opacity})`,
              }}
            />
          ))}
        </div>
        <span className="text-xs text-gray-400 dark:text-gray-500">More</span>
      </div>
    </div>
  );
}
