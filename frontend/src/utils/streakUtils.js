import { parseISO, differenceInDays, isToday, isYesterday, format } from 'date-fns';

/**
 * Calculate current streak from an array of completion date strings.
 * Expects completedDates to be an array of ISO date strings or Date objects.
 */
export const calculateStreak = (completedDates = []) => {
  if (!completedDates || completedDates.length === 0) return 0;

  // Normalize to yyyy-MM-dd strings and deduplicate
  const dateSet = new Set(
    completedDates.map((d) => {
      const date = typeof d === 'string' ? parseISO(d) : d;
      return format(date, 'yyyy-MM-dd');
    })
  );

  const sortedDates = Array.from(dateSet)
    .sort()
    .reverse(); // most recent first

  if (sortedDates.length === 0) return 0;

  const mostRecent = parseISO(sortedDates[0]);

  // If last completion wasn't today or yesterday, streak is broken
  if (!isToday(mostRecent) && !isYesterday(mostRecent)) return 0;

  let streak = 1;
  for (let i = 1; i < sortedDates.length; i++) {
    const current = parseISO(sortedDates[i]);
    const previous = parseISO(sortedDates[i - 1]);
    const diff = differenceInDays(previous, current);
    if (diff === 1) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
};

/**
 * Calculate longest streak from completion dates.
 */
export const calculateLongestStreak = (completedDates = []) => {
  if (!completedDates || completedDates.length === 0) return 0;

  const dateSet = new Set(
    completedDates.map((d) => {
      const date = typeof d === 'string' ? parseISO(d) : d;
      return format(date, 'yyyy-MM-dd');
    })
  );

  const sortedDates = Array.from(dateSet).sort();

  let longestStreak = 1;
  let currentStreak = 1;

  for (let i = 1; i < sortedDates.length; i++) {
    const current = parseISO(sortedDates[i]);
    const previous = parseISO(sortedDates[i - 1]);
    const diff = differenceInDays(current, previous);
    if (diff === 1) {
      currentStreak++;
      longestStreak = Math.max(longestStreak, currentStreak);
    } else {
      currentStreak = 1;
    }
  }
  return longestStreak;
};

/**
 * Check if habit was completed today.
 */
export const isCompletedToday = (completedDates = []) => {
  if (!completedDates || completedDates.length === 0) return false;
  const today = format(new Date(), 'yyyy-MM-dd');
  return completedDates.some((d) => {
    const date = typeof d === 'string' ? parseISO(d) : d;
    return format(date, 'yyyy-MM-dd') === today;
  });
};

/**
 * Get completion status for last N days.
 */
export const getCompletionHistory = (completedDates = [], days = 30) => {
  const dateSet = new Set(
    completedDates.map((d) => {
      const date = typeof d === 'string' ? parseISO(d) : d;
      return format(date, 'yyyy-MM-dd');
    })
  );

  const result = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = format(d, 'yyyy-MM-dd');
    result.push({ date: key, completed: dateSet.has(key) });
  }
  return result;
};
