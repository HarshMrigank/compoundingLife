import { useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { getLevelFromXp, getLevelBadgeColor } from '../../utils/xpUtils.js';
import Badge from '../ui/Badge.jsx';

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/habits': 'Habits',
  '/skills': 'Skills',
  '/goals': 'Goals',
  '/achievements': 'Achievements',
  '/analytics': 'Analytics',
  '/profile': 'Profile',
};

export default function Navbar({ onMenuClick }) {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const xp = user?.totalXp || 0;
  const level = getLevelFromXp(xp);
  const initials = user?.username?.slice(0, 2)?.toUpperCase() || 'U';

  const title = pageTitles[pathname] || 'CompoundingLife';

  return (
    <header className="sticky top-0 z-30 flex items-center h-16 px-4 sm:px-6 gap-4 border-b bg-white/80 dark:bg-gray-950/80 backdrop-blur-sm border-gray-200 dark:border-gray-800">
      {/* Mobile menu button */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-lg text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {/* Page title */}
      <h1 className="text-base font-semibold text-gray-900 dark:text-gray-100 flex-1">
        {title}
      </h1>

      {/* Right section */}
      <div className="flex items-center gap-2">
        <ThemeToggle />

        {/* Level badge */}
        <Badge variant="xp" size="sm">
          Lv. {level}
        </Badge>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold shadow-sm cursor-pointer">
          {initials}
        </div>
      </div>
    </header>
  );
}
