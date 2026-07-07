import { motion } from 'framer-motion';
import { Home, CalendarDays, Search, User, Plus } from 'lucide-react';
import { Page } from '../types';

interface Props {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  isDark: boolean;
}

const navItems = [
  { page: 'home' as Page, icon: Home, label: 'Home' },
  { page: 'calendar' as Page, icon: CalendarDays, label: 'Calendar' },
  { page: 'new-entry' as Page, icon: Plus, label: 'New', isCenter: true },
  { page: 'search' as Page, icon: Search, label: 'Search' },
  { page: 'profile' as Page, icon: User, label: 'Profile' },
];

export default function BottomNav({ currentPage, onNavigate, isDark }: Props) {
  return (
    <div className={`fixed bottom-0 left-0 right-0 z-50 ${
      isDark ? 'glass-dark border-t border-white/5' : 'glass-light border-t border-lavender-100/40'
    }`}>
      <div className="safe-bottom">
        <nav className="max-w-lg mx-auto flex items-center justify-around px-3 pt-1 pb-1">
          {navItems.map((item) => {
            const isActive = currentPage === item.page;
            const Icon = item.icon;

            if (item.isCenter) {
              return (
                <motion.button
                  key={item.page}
                  whileTap={{ scale: 0.85 }}
                  onClick={() => onNavigate(item.page)}
                  className="relative -mt-7"
                >
                  <div className="w-[56px] h-[56px] rounded-full gradient-accent flex items-center justify-center shadow-xl shadow-lavender-400/30 ring-4 ring-white/20">
                    <Icon className="w-6 h-6 text-white" strokeWidth={2.5} />
                  </div>
                </motion.button>
              );
            }

            return (
              <motion.button
                key={item.page}
                whileTap={{ scale: 0.85 }}
                onClick={() => onNavigate(item.page)}
                className="flex flex-col items-center py-2 px-4 relative"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -top-1 w-8 h-[3px] rounded-full gradient-accent"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
                <Icon
                  className={`w-[22px] h-[22px] transition-colors ${
                    isActive
                      ? 'text-lavender-500'
                      : isDark
                      ? 'text-gray-500'
                      : 'text-gray-400'
                  }`}
                  strokeWidth={isActive ? 2.5 : 1.8}
                />
                <span
                  className={`text-[10px] mt-0.5 font-semibold transition-colors ${
                    isActive
                      ? 'text-lavender-500'
                      : isDark
                      ? 'text-gray-600'
                      : 'text-gray-400'
                  }`}
                >
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
