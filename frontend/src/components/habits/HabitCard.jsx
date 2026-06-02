import { useState } from 'react';
import { MoreVertical, CheckCircle2, Circle, Flame, Edit2, Trash2, Archive } from 'lucide-react';
import Card from '../ui/Card.jsx';
import Badge from '../ui/Badge.jsx';
import { isCompletedToday } from '../../utils/streakUtils.js';
import { useCompleteHabit, useDeleteHabit, useArchiveHabit } from '../../hooks/useHabits.js';

const HABIT_COLORS = {
  indigo: 'bg-indigo-500',
  violet: 'bg-violet-500',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  red: 'bg-red-500',
  blue: 'bg-blue-500',
  pink: 'bg-pink-500',
  teal: 'bg-teal-500',
};

export default function HabitCard({ habit, onEdit, onViewDetail }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const completeHabit = useCompleteHabit();
  const deleteHabit = useDeleteHabit();
  const archiveHabit = useArchiveHabit();

  const completedToday = isCompletedToday(habit.completedDates || habit.completions || []);
  const streak = habit.currentStreak || 0;
  const colorClass = HABIT_COLORS[habit.color] || 'bg-indigo-500';

  const handleComplete = (e) => {
    e.stopPropagation();
    completeHabit.mutate(habit.id);
  };

  const handleDelete = () => {
    setMenuOpen(false);
    if (window.confirm(`Delete "${habit.name}"? This cannot be undone.`)) {
      deleteHabit.mutate(habit.id);
    }
  };

  const handleArchive = () => {
    setMenuOpen(false);
    archiveHabit.mutate(habit.id);
  };

  return (
    <Card interactive={false} className="relative group">
      {/* Color bar */}
      <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-xl ${colorClass}`} />
      <div className="pl-3">
        <div className="flex items-start justify-between gap-2">
          {/* Main info */}
          <div
            className="flex-1 min-w-0 cursor-pointer"
            onClick={() => onViewDetail?.(habit)}
          >
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">
                {habit.name}
              </h3>
              <Badge variant="default" size="sm">
                {habit.frequency || 'DAILY'}
              </Badge>
            </div>
            {habit.description && (
              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-2">
                {habit.description}
              </p>
            )}
            {/* Streak */}
            <div className="flex items-center gap-1">
              <span className={`streak-flame text-base ${streak > 0 ? 'text-amber-500' : 'text-gray-300 dark:text-gray-600'}`}>
                🔥
              </span>
              <span className={`text-xs font-semibold ${streak > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-gray-400 dark:text-gray-600'}`}>
                {streak} day{streak !== 1 ? 's' : ''}
              </span>
              {habit.longestStreak > 0 && (
                <span className="text-xs text-gray-400 dark:text-gray-500 ml-1">
                  · best {habit.longestStreak}
                </span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 flex-shrink-0">
            {/* Complete button */}
            <button
              onClick={handleComplete}
              disabled={completeHabit.isPending}
              className={[
                'p-1.5 rounded-lg transition-all duration-150',
                completedToday
                  ? 'text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10'
                  : 'text-gray-400 hover:text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-500/10',
              ].join(' ')}
              title={completedToday ? 'Completed today!' : 'Mark complete'}
            >
              {completedToday ? <CheckCircle2 size={20} /> : <Circle size={20} />}
            </button>

            {/* Menu */}
            <div className="relative">
              <button
                onClick={(e) => { e.stopPropagation(); setMenuOpen((v) => !v); }}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <MoreVertical size={16} />
              </button>
              {menuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setMenuOpen(false)}
                  />
                  <div className="absolute right-0 top-full mt-1 z-20 w-36 rounded-lg border bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 shadow-lg overflow-hidden">
                    <button
                      onClick={() => { setMenuOpen(false); onEdit?.(habit); }}
                      className="flex items-center gap-2 w-full px-3 py-2 text-xs text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <Edit2 size={13} /> Edit
                    </button>
                    <button
                      onClick={handleArchive}
                      className="flex items-center gap-2 w-full px-3 py-2 text-xs text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <Archive size={13} /> Archive
                    </button>
                    <button
                      onClick={handleDelete}
                      className="flex items-center gap-2 w-full px-3 py-2 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                    >
                      <Trash2 size={13} /> Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Today status */}
        {completedToday && (
          <div className="mt-2 pt-2 border-t border-gray-100 dark:border-gray-800">
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
              ✓ Completed today
            </span>
          </div>
        )}
      </div>
    </Card>
  );
}
