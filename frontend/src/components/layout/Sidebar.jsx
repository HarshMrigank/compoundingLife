import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Flame,
  Zap,
  Target,
  Trophy,
  BarChart2,
  User,
  X,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth.js';
import { getLevelFromXp, getXpProgress, getLevelTitle } from '../../utils/xpUtils.js';
import ProgressBar from '../ui/ProgressBar.jsx';

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/habits', icon: Flame, label: 'Habits' },
  { path: '/skills', icon: Zap, label: 'Skills' },
  { path: '/goals', icon: Target, label: 'Goals' },
  { path: '/achievements', icon: Trophy, label: 'Achievements' },
  { path: '/analytics', icon: BarChart2, label: 'Analytics' },
  { path: '/profile', icon: User, label: 'Profile' },
];

export default function Sidebar({ isOpen, onClose }) {
  const { user } = useAuth();
  const xp = user?.totalXp || 0;
  const level = getLevelFromXp(xp);
  const xpProgress = getXpProgress(xp);
  const levelTitle = getLevelTitle(level);

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={[
          'fixed top-0 left-0 z-50 h-full flex flex-col',
          'w-64 border-r',
          'bg-white dark:bg-gray-950',
          'border-gray-200 dark:border-gray-800',
          'transition-transform duration-300 ease-in-out',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        ].join(' ')}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-sm">
              <Sparkles size={16} className="text-white" />
            </div>
            <span className="text-sm font-bold text-gray-900 dark:text-gray-100 tracking-tight">
              CompoundingLife
            </span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-1 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {navItems.map(({ path, icon: Icon, label }) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => window.innerWidth < 1024 && onClose()}
              className={({ isActive }) =>
                [
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium',
                  'transition-all duration-150',
                  isActive
                    ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100',
                ].join(' ')
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={18}
                    className={isActive ? 'text-indigo-500' : 'text-gray-400 dark:text-gray-500'}
                  />
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* User XP Display */}
        <div className="px-4 py-4 border-t border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold shadow-sm">
              {user?.username?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-gray-900 dark:text-gray-100 truncate">
                {user?.username || 'User'}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Lv. {level} · {levelTitle}
              </p>
            </div>
          </div>
          <ProgressBar
            value={xpProgress}
            max={500}
            size="xs"
            color="xp"
          />
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1.5 text-right">
            {xpProgress}/500 XP
          </p>
        </div>
      </aside>
    </>
  );
}
