// XP and Level utilities for CompoundingLife

const XP_PER_LEVEL = 500;

export const getLevelFromXp = (xp) => Math.floor((xp || 0) / XP_PER_LEVEL) + 1;

export const getXpForLevel = (level) => (level - 1) * XP_PER_LEVEL;

export const getXpProgress = (xp) => (xp || 0) % XP_PER_LEVEL;

export const getXpToNextLevel = () => XP_PER_LEVEL;

export const getXpProgressPercent = (xp) => {
  const progress = getXpProgress(xp);
  return Math.round((progress / XP_PER_LEVEL) * 100);
};

export const getLevelTitle = (level) => {
  const titles = [
    'Novice',       // 1
    'Apprentice',   // 2
    'Journeyman',   // 3
    'Adept',        // 4
    'Expert',       // 5
    'Veteran',      // 6
    'Master',       // 7
    'Grandmaster',  // 8
    'Legend',       // 9
    'Transcendent', // 10+
  ];
  const idx = Math.min(level - 1, titles.length - 1);
  return titles[idx];
};

export const getLevelColor = (level) => {
  if (level >= 10) return 'text-amber-400';
  if (level >= 7)  return 'text-violet-400';
  if (level >= 4)  return 'text-indigo-400';
  return 'text-emerald-400';
};

export const getLevelBadgeColor = (level) => {
  if (level >= 10) return 'bg-amber-500/20 text-amber-400 border border-amber-500/30';
  if (level >= 7)  return 'bg-violet-500/20 text-violet-400 border border-violet-500/30';
  if (level >= 4)  return 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30';
  return 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30';
};
