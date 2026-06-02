import { getLast7Days, formatDayName, formatISODate } from '../../utils/dateUtils.js';

export default function WeeklyGrid({ habits = [] }) {
  const days = getLast7Days();

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-max">
        <thead>
          <tr>
            <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 pr-4 pb-2 w-32">
              Habit
            </th>
            {days.map((day) => (
              <th
                key={day.toISOString()}
                className="text-center text-xs font-medium text-gray-500 dark:text-gray-400 pb-2 w-10"
              >
                {formatDayName(day)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="space-y-1">
          {habits.length === 0 ? (
            <tr>
              <td colSpan={8} className="text-center text-sm text-gray-400 dark:text-gray-500 py-4">
                No habits yet
              </td>
            </tr>
          ) : (
            habits.map((habit) => {
              const completedDates = new Set(
                (habit.completedDates || habit.completions || []).map((d) =>
                  typeof d === 'string' ? d.slice(0, 10) : formatISODate(d)
                )
              );
              return (
                <tr key={habit.id}>
                  <td className="pr-4 py-1">
                    <span className="text-xs font-medium text-gray-700 dark:text-gray-300 truncate block max-w-[120px]">
                      {habit.name}
                    </span>
                  </td>
                  {days.map((day) => {
                    const key = formatISODate(day);
                    const done = completedDates.has(key);
                    return (
                      <td key={key} className="text-center py-1">
                        <div
                          className={[
                            'w-7 h-7 mx-auto rounded-md flex items-center justify-center text-xs',
                            done
                              ? 'bg-indigo-500 text-white shadow-sm'
                              : 'bg-gray-100 dark:bg-gray-800 text-gray-300 dark:text-gray-600',
                          ].join(' ')}
                          title={key}
                        >
                          {done ? '✓' : '·'}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
