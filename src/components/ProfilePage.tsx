import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  User,
  Palette,
  Bell,
  Lock,
  BellRing,
  Moon,
  Sun,
  ChevronRight,
  Download,
  Flame,
  BookOpen,
  Heart,
  Share2,
  Shield,
  Sparkles,
} from 'lucide-react';
import { AppData, Page } from '../types';

interface Props {
  data: AppData;
  onNavigate: (page: Page) => void;
  onToggleTheme: () => void;
  onSetReminderEnabled: (enabled: boolean) => void;
  onSetReminderTime: (time: string) => void;
  isDark: boolean;
  installPrompt: any;
  onInstall: () => void;
  isIOS: boolean;
  showIOSBanner: boolean;
  onDismissIOSBanner: () => void;
}

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
};

export default function ProfilePage({
  data,
  onNavigate,
  onToggleTheme,
  onSetReminderEnabled,
  onSetReminderTime,
  isDark,
  installPrompt,
  onInstall,
  isIOS,
  showIOSBanner,
  onDismissIOSBanner,
}: Props) {
  const [showReminder, setShowReminder] = useState(false);
  const favorites = data.entries.filter((e) => e.isFavorite).length;

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="min-h-screen min-h-dvh pb-28 max-w-lg mx-auto"
    >
      {/* Header */}
      <div className={`sticky top-0 z-40 px-4 py-3 flex items-center ${
        isDark ? 'glass-dark' : 'glass-light'
      }`}>
        <button onClick={() => onNavigate('home')} className="p-2 -ml-2">
          <ArrowLeft className={`w-5 h-5 ${isDark ? 'text-white' : 'text-gray-700'}`} />
        </button>
      </div>

      {/* Profile Hero */}
      <motion.div variants={item} className="flex flex-col items-center mt-2 mb-6 relative">
        <div className={`absolute -top-4 w-[200px] h-[200px] rounded-full blur-3xl ${
          isDark ? 'bg-lavender-800/20' : 'bg-lavender-200/30'
        }`} />
        <div className="relative">
          <div className="w-24 h-24 rounded-full gradient-accent flex items-center justify-center text-white text-3xl font-bold shadow-xl shadow-lavender-400/25">
            S
          </div>
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -top-1 -right-1"
          >
            <Sparkles className="w-5 h-5 text-yellow-400 fill-yellow-400" />
          </motion.div>
        </div>
        <h2 className={`text-2xl font-serif font-bold mt-3 ${isDark ? 'text-white' : 'text-gray-800'}`}>
          Susan
        </h2>
        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
          Journaling since {new Date().getFullYear()} ✨
        </p>
      </motion.div>

      {/* Stats Row */}
      <motion.div variants={item} className="grid grid-cols-3 gap-3 px-5 mb-7">
        <div className={`rounded-2xl p-3.5 text-center ${
          isDark ? 'bg-lavender-900/30 border border-lavender-700/20' : 'bg-white/80 border border-lavender-100/60 shadow-sm'
        }`}>
          <BookOpen className={`w-5 h-5 mx-auto mb-1.5 ${isDark ? 'text-lavender-400' : 'text-lavender-500'}`} />
          <span className={`text-xl font-bold block ${isDark ? 'text-white' : 'text-gray-800'}`}>{data.entries.length}</span>
          <p className={`text-[10px] font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Entries</p>
        </div>
        <div className={`rounded-2xl p-3.5 text-center ${
          isDark ? 'bg-lavender-900/30 border border-lavender-700/20' : 'bg-white/80 border border-lavender-100/60 shadow-sm'
        }`}>
          <Flame className={`w-5 h-5 mx-auto mb-1.5 text-orange-400`} />
          <span className={`text-xl font-bold block ${isDark ? 'text-white' : 'text-gray-800'}`}>{data.streak.current}</span>
          <p className={`text-[10px] font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Streak</p>
        </div>
        <div className={`rounded-2xl p-3.5 text-center ${
          isDark ? 'bg-lavender-900/30 border border-lavender-700/20' : 'bg-white/80 border border-lavender-100/60 shadow-sm'
        }`}>
          <Heart className={`w-5 h-5 mx-auto mb-1.5 text-blush-400`} />
          <span className={`text-xl font-bold block ${isDark ? 'text-white' : 'text-gray-800'}`}>{favorites}</span>
          <p className={`text-[10px] font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Favorites</p>
        </div>
      </motion.div>

      {/* Settings */}
      <div className="px-5 space-y-2.5">
        <motion.p variants={item} className={`text-[10px] font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
          Settings
        </motion.p>

        {/* My Account */}
        <motion.div variants={item}>
          <MenuItem
            icon={<User className="w-5 h-5" />}
            label="My Account"
            subtitle="Susan's Journal"
            isDark={isDark}
          />
        </motion.div>

        {/* Appearance / Theme Toggle */}
        <motion.div variants={item}>
          <div
            onClick={onToggleTheme}
            className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all ${
              isDark
                ? 'bg-lavender-900/30 border border-lavender-700/20 active:bg-lavender-900/50'
                : 'bg-white/80 border border-lavender-100/60 shadow-sm active:shadow-md'
            }`}
          >
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${
              isDark ? 'bg-lavender-800/50' : 'bg-gradient-to-br from-lavender-50 to-sky-50'
            }`}>
              <Palette className={`w-5 h-5 ${isDark ? 'text-lavender-300' : 'text-lavender-500'}`} />
            </div>
            <div className="flex-1">
              <p className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>Appearance</p>
              <p className={`text-[11px] ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                Custom Themes & Dark Mode Toggle
              </p>
            </div>
            <div
              className={`w-[52px] h-[30px] rounded-full p-[3px] transition-colors ${
                isDark ? 'bg-lavender-500' : 'bg-gray-200'
              }`}
            >
              <motion.div
                animate={{ x: isDark ? 22 : 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="w-6 h-6 rounded-full bg-white shadow-md flex items-center justify-center"
              >
                {isDark ? (
                  <Moon className="w-3.5 h-3.5 text-lavender-500" />
                ) : (
                  <Sun className="w-3.5 h-3.5 text-yellow-500" />
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Diary Reminders */}
        <motion.div variants={item}>
          <div
            className={`rounded-2xl overflow-hidden transition-all ${
              isDark
                ? 'bg-lavender-900/30 border border-lavender-700/20'
                : 'bg-white/80 border border-lavender-100/60 shadow-sm'
            }`}
          >
            <div
              onClick={() => setShowReminder(!showReminder)}
              className="flex items-center gap-4 p-4 cursor-pointer"
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                isDark ? 'bg-lavender-800/50' : 'bg-gradient-to-br from-lavender-50 to-sky-50'
              }`}>
                <BellRing className={`w-5 h-5 ${isDark ? 'text-lavender-300' : 'text-lavender-500'}`} />
              </div>
              <div className="flex-1">
                <p className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>Diary Reminders</p>
                <p className={`text-[11px] ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  {data.reminderEnabled ? `Enabled at ${data.reminderTime || '9:00 PM'}` : 'Set daily writing reminders'}
                </p>
              </div>
              <motion.div animate={{ rotate: showReminder ? 90 : 0 }}>
                <ChevronRight className={`w-5 h-5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
              </motion.div>
            </div>

            {showReminder && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                className="px-4 pb-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Enable Reminders</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSetReminderEnabled(!data.reminderEnabled);
                    }}
                    className={`w-[52px] h-[30px] rounded-full p-[3px] transition-colors ${
                      data.reminderEnabled ? 'bg-lavender-500' : isDark ? 'bg-gray-600' : 'bg-gray-200'
                    }`}
                  >
                    <motion.div
                      animate={{ x: data.reminderEnabled ? 22 : 0 }}
                      className="w-6 h-6 rounded-full bg-white shadow-md"
                    />
                  </button>
                </div>
                {data.reminderEnabled && (
                  <div>
                    <label className={`text-[10px] font-semibold uppercase tracking-wider block mb-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                      Reminder Time
                    </label>
                    <input
                      type="time"
                      value={data.reminderTime || '21:00'}
                      onChange={(e) => onSetReminderTime(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                      className={`w-full px-3 py-2.5 rounded-xl text-sm outline-none ${
                        isDark
                          ? 'bg-lavender-800/50 text-white border border-lavender-700/30'
                          : 'bg-lavender-50 text-gray-700 border border-lavender-100'
                      }`}
                    />
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* App Lock */}
        <motion.div variants={item}>
          <MenuItem
            icon={<Lock className="w-5 h-5" />}
            label="App Lock"
            subtitle="PIN/Fingerprint protection"
            isDark={isDark}
          />
        </motion.div>

        {/* Notifications */}
        <motion.div variants={item}>
          <MenuItem
            icon={<Bell className="w-5 h-5" />}
            label="Notifications"
            subtitle="Manage notification preferences"
            isDark={isDark}
          />
        </motion.div>

        {/* Privacy */}
        <motion.div variants={item}>
          <MenuItem
            icon={<Shield className="w-5 h-5" />}
            label="Privacy"
            subtitle="All data stays on your device"
            isDark={isDark}
          />
        </motion.div>

        {/* Install PWA */}
        {(installPrompt || isIOS) && (
          <motion.div variants={item}>
            <div
              onClick={installPrompt ? onInstall : undefined}
              className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all ${
                isDark
                  ? 'bg-gradient-to-r from-lavender-900/40 to-sky-900/30 border border-lavender-700/20'
                  : 'bg-gradient-to-r from-lavender-50 to-sky-50 border border-lavender-100/60 shadow-sm'
              }`}
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                isDark ? 'bg-lavender-800/50' : 'bg-white'
              }`}>
                <Download className={`w-5 h-5 ${isDark ? 'text-lavender-300' : 'text-lavender-500'}`} />
              </div>
              <div className="flex-1">
                <p className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                  Install Memoir App
                </p>
                <p className={`text-[11px] ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  {isIOS ? 'Add to Home Screen from Safari' : 'Install for offline access'}
                </p>
              </div>
              <ChevronRight className={`w-5 h-5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
            </div>
          </motion.div>
        )}

        <div className="h-2" />
        <motion.p variants={item} className={`text-[10px] font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
          Data
        </motion.p>

        {/* Export */}
        <motion.div variants={item}>
          <MenuItem
            icon={<Share2 className="w-5 h-5" />}
            label="Export Data"
            subtitle="Download your journal as JSON"
            isDark={isDark}
            onClick={() => {
              const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `memoir-backup-${new Date().toISOString().split('T')[0]}.json`;
              a.click();
              URL.revokeObjectURL(url);
            }}
          />
        </motion.div>

        {/* App Version */}
        <motion.div variants={item} className="text-center pt-6 pb-4">
          <p className={`text-[11px] font-medium ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
            Memoir v1.0 • Made with 💜
          </p>
          <p className={`text-[10px] ${isDark ? 'text-gray-700' : 'text-gray-300'}`}>
            All data stored locally on your device
          </p>
        </motion.div>
      </div>

      {/* iOS Install Banner */}
      {isIOS && showIOSBanner && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-24 left-4 right-4 max-w-lg mx-auto z-50"
        >
          <div className={`rounded-2xl p-4 shadow-2xl ${
            isDark ? 'bg-lavender-900 border border-lavender-700/30' : 'bg-white border border-lavender-100 shadow-xl'
          }`}>
            <div className="flex items-start gap-3">
              <div className="text-2xl">📱</div>
              <div className="flex-1">
                <p className={`text-sm font-semibold mb-1 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                  Add to Home Screen
                </p>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  Tap the Share button <span className="inline-block">⬆️</span> in Safari, then tap "Add to Home Screen" to install Memoir.
                </p>
              </div>
              <button onClick={onDismissIOSBanner} className="p-1">
                <span className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>✕</span>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

function MenuItem({
  icon,
  label,
  subtitle,
  isDark,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  subtitle: string;
  isDark: boolean;
  onClick?: () => void;
}) {
  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all ${
        isDark
          ? 'bg-lavender-900/30 border border-lavender-700/20 active:bg-lavender-900/50'
          : 'bg-white/80 border border-lavender-100/60 shadow-sm active:shadow-md'
      }`}
    >
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${
        isDark ? 'bg-lavender-800/50' : 'bg-gradient-to-br from-lavender-50 to-sky-50'
      }`}>
        <span className={isDark ? 'text-lavender-300' : 'text-lavender-500'}>{icon}</span>
      </div>
      <div className="flex-1">
        <p className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>{label}</p>
        <p className={`text-[11px] ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{subtitle}</p>
      </div>
      <ChevronRight className={`w-5 h-5 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
    </motion.div>
  );
}
