import { Zap } from 'lucide-react';
import {
  getLevelFromXp,
  getXpProgress,
  getXpToNextLevel,
  getLevelTitle,
  getLevelColor,
  getLevelBadgeColor,
} from '../../utils/xpUtils.js';
import ProgressBar from '../ui/ProgressBar.jsx';

export default function LevelDisplay({ xp = 0, showDetailed = false }) {
  const level = getLevelFromXp(xp);
  const progress = getXpProgress(xp);
  const toNext = getXpToNextLevel();
  const title = getLevelTitle(level);
  const levelColor = getLevelColor(level);
  const badgeClass = getLevelBadgeColor(level);

  if (!showDetailed) {
    return (
      <div className="flex items-center gap-2">
        <span className={`text-sm font-bold ${levelColor}`}>Lv. {level}</span>
        <span className="text-xs text-gray-500 dark:text-gray-400">{title}</span>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-sm">
          <Zap size={22} className="text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className={`text-2xl font-bold ${levelColor}`}>{level}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${badgeClass}`}>
              {title}
            </span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {xp.toLocaleString()} total XP
          </p>
        </div>
      </div>

      <div>
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1.5">
          <span>Level {level}</span>
          <span>{progress} / {toNext} XP</span>
          <span>Level {level + 1}</span>
        </div>
        <ProgressBar value={progress} max={toNext} size="md" color="xp" />
      </div>
    </div>
  );
}
