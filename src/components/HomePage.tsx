import { motion } from 'framer-motion';
import { Flame, Heart, ChevronRight, Edit3, Sailboat, Clock, TrendingUp, BookOpen } from 'lucide-react';
import { AppData, DiaryEntry, Mood, MOOD_EMOJIS, Page } from '../types';
import { getDailyQuote } from '../quotes';
import { getTodayMood } from '../store';

interface Props {
  data: AppData;
  onNavigate: (page: Page, entryId?: string) => void;
  onCheckInMood: (mood: Mood) => void;
  onToggleFavorite: (id: string) => void;
  isDark: boolean;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

function formatDate(): string {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });
}

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07 } },
};

const itemAnim = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const moods: Mood[] = ['amazing', 'happy', 'neutral', 'sad', 'awful'];
const MOOD_LABELS: Record<Mood, string> = {
  amazing: 'Amazing',
  happy: 'Happy',
  neutral: 'Okay',
  sad: 'Sad',
  awful: 'Awful',
};

export default function HomePage({ data, onNavigate, onCheckInMood, onToggleFavorite, isDark }: Props) {
  const quote = getDailyQuote();
  const todayMood = getTodayMood(data);
  const recentEntries = data.entries.slice(0, 4);
  const favorites = data.entries.filter((e) => e.isFavorite).slice(0, 3);

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="pb-28 px-5 pt-6 max-w-lg mx-auto"
    >
      {/* Header */}
      <motion.div variants={itemAnim} className="flex items-center justify-between mb-1">
        <div>
          <h1 className={`text-[26px] font-serif font-bold leading-tight ${isDark ? 'text-white' : 'text-gray-800'}`}>
            {getGreeting()},
          </h1>
          <h1 className={`text-[26px] font-serif font-bold leading-tight ${isDark ? 'text-white' : 'text-gray-800'}`}>
            Susan 👋
          </h1>
          <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            <Clock className="w-3.5 h-3.5 inline mr-1 -mt-0.5" />
            {formatDate()}
          </p>
        </div>
        <motion.div
          whileTap={{ scale: 0.9 }}
          onClick={() => onNavigate('profile')}
          className="w-12 h-12 rounded-full gradient-accent flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-lavender-400/25 cursor-pointer"
        >
          S
        </motion.div>
      </motion.div>

      {/* Inspirational Quote Card */}
      <motion.div
        variants={itemAnim}
        className={`rounded-3xl p-5 mt-5 relative overflow-hidden ${
          isDark
            ? 'bg-gradient-to-br from-lavender-900/60 to-lavender-800/30 border border-lavender-700/30'
            : 'bg-gradient-to-br from-lavender-50 via-white to-sky-50 border border-lavender-100/80'
        } shadow-sm`}
      >
        <div className="flex items-start gap-4">
          <div className="flex-1">
            <p className={`text-[13px] font-medium italic leading-relaxed ${isDark ? 'text-lavender-200' : 'text-gray-700'}`}>
              "{quote.text}"
            </p>
            <p className={`text-[11px] mt-2.5 font-medium ${isDark ? 'text-lavender-400' : 'text-lavender-500'}`}>
              — {quote.author}
            </p>
          </div>
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
            isDark ? 'bg-sky-400/10' : 'bg-sky-50'
          }`}>
            <Sailboat className={`w-8 h-8 ${isDark ? 'text-sky-400/60' : 'text-sky-300'}`} />
          </div>
        </div>
        {/* Decorative circles */}
        <div className={`absolute -top-6 -right-6 w-20 h-20 rounded-full ${isDark ? 'bg-lavender-500/5' : 'bg-lavender-200/20'}`} />
        <div className={`absolute -bottom-4 -left-4 w-16 h-16 rounded-full ${isDark ? 'bg-sky-500/5' : 'bg-sky-200/15'}`} />
      </motion.div>

      {/* Mood Tracker */}
      <motion.div variants={itemAnim} className="mt-6">
        <h2 className={`text-lg font-serif font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-800'}`}>
          Mood Tracker
        </h2>
        <div className={`rounded-3xl p-5 ${
          isDark ? 'bg-lavender-900/30 border border-lavender-700/20' : 'bg-white/80 border border-lavender-100/60'
        } shadow-sm`}>
          <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            {todayMood ? `You're feeling ${MOOD_LABELS[todayMood.mood]} today ${MOOD_EMOJIS[todayMood.mood]}` : 'How are you feeling today?'}
          </p>
          <div className="flex justify-between">
            {moods.map((mood) => (
              <motion.button
                key={mood}
                whileTap={{ scale: 0.8 }}
                whileHover={{ scale: 1.15, y: -4 }}
                onClick={() => onCheckInMood(mood)}
                className={`flex flex-col items-center gap-1.5 p-2 rounded-2xl transition-all ${
                  todayMood?.mood === mood
                    ? isDark
                      ? 'bg-lavender-700/50 ring-2 ring-lavender-400 shadow-md shadow-lavender-500/20'
                      : 'bg-lavender-100 ring-2 ring-lavender-400 shadow-md shadow-lavender-300/30'
                    : ''
                }`}
              >
                <span className="text-[28px]">{MOOD_EMOJIS[mood]}</span>
                <span className={`text-[10px] font-medium ${
                  todayMood?.mood === mood
                    ? isDark ? 'text-lavender-200' : 'text-lavender-600'
                    : isDark ? 'text-gray-500' : 'text-gray-400'
                }`}>{MOOD_LABELS[mood]}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Stats Row */}
      <motion.div variants={itemAnim} className="grid grid-cols-3 gap-3 mt-6">
        <div className={`rounded-2xl p-3.5 text-center ${
          isDark ? 'bg-lavender-900/30 border border-lavender-700/20' : 'bg-white/80 border border-lavender-100/60'
        } shadow-sm`}>
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <Flame className="w-4 h-4 text-orange-400" />
            <span className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
              {data.streak.current}
            </span>
          </div>
          <p className={`text-[10px] font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Day Streak</p>
        </div>
        <div className={`rounded-2xl p-3.5 text-center ${
          isDark ? 'bg-lavender-900/30 border border-lavender-700/20' : 'bg-white/80 border border-lavender-100/60'
        } shadow-sm`}>
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <BookOpen className="w-4 h-4 text-lavender-400" />
            <span className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
              {data.entries.length}
            </span>
          </div>
          <p className={`text-[10px] font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Total Entries</p>
        </div>
        <div className={`rounded-2xl p-3.5 text-center ${
          isDark ? 'bg-lavender-900/30 border border-lavender-700/20' : 'bg-white/80 border border-lavender-100/60'
        } shadow-sm`}>
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
              {data.streak.longest}
            </span>
          </div>
          <p className={`text-[10px] font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Best Streak</p>
        </div>
      </motion.div>

      {/* Recent Entries */}
      <motion.div variants={itemAnim} className="mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className={`text-lg font-serif font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
            Recent Entries
          </h2>
          <button
            onClick={() => onNavigate('search')}
            className={`text-xs font-semibold ${isDark ? 'text-lavender-400' : 'text-lavender-500'}`}
          >
            See all
          </button>
        </div>

        {recentEntries.length === 0 ? (
          <div className={`rounded-3xl p-10 text-center ${
            isDark ? 'bg-lavender-900/30 border border-lavender-700/20' : 'bg-white/80 border border-lavender-100/60'
          } shadow-sm`}>
            <img src="/images/empty-journal.png" alt="" className="w-28 h-28 mx-auto mb-4 opacity-70" />
            <h3 className={`text-base font-serif font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-800'}`}>
              Your story begins here
            </h3>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              Start writing your first journal entry and capture today's moments.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentEntries.map((entry, i) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <EntryCard
                  entry={entry}
                  isDark={isDark}
                  onNavigate={onNavigate}
                  onToggleFavorite={onToggleFavorite}
                />
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Start New Entry Button */}
      <motion.div variants={itemAnim} className="mt-6">
        <motion.button
          whileTap={{ scale: 0.97 }}
          whileHover={{ scale: 1.01 }}
          onClick={() => onNavigate('new-entry')}
          className="w-full py-4 rounded-2xl gradient-accent text-white font-semibold text-[15px] shadow-lg shadow-lavender-400/25 flex items-center justify-center gap-2.5"
        >
          <Edit3 className="w-[18px] h-[18px]" />
          Start a New Entry ✍️
        </motion.button>
      </motion.div>

      {/* Favorite Memories */}
      {favorites.length > 0 && (
        <motion.div variants={itemAnim} className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className={`text-lg font-serif font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
              ❤️ Favorite Memories
            </h2>
          </div>
          <div className="space-y-3">
            {favorites.map((entry) => (
              <EntryCard
                key={entry.id}
                entry={entry}
                isDark={isDark}
                onNavigate={onNavigate}
                onToggleFavorite={onToggleFavorite}
                compact
              />
            ))}
          </div>
        </motion.div>
      )}

      {/* Writing Streak Motivation */}
      {data.streak.current > 0 && (
        <motion.div variants={itemAnim} className="mt-6">
          <div className={`rounded-3xl p-5 text-center relative overflow-hidden ${
            isDark
              ? 'bg-gradient-to-r from-orange-900/30 to-amber-900/20 border border-orange-700/20'
              : 'bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-100/60'
          }`}>
            <div className="flex items-center justify-center gap-2 mb-2">
              <Flame className="w-6 h-6 text-orange-400" />
              <span className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                {data.streak.current} Day Streak! 🔥
              </span>
            </div>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {data.streak.current >= 7
                ? "Amazing consistency! Keep the momentum going!"
                : "You're building a great habit. Don't break the chain!"}
            </p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

function EntryCard({
  entry,
  isDark,
  onNavigate,
  onToggleFavorite,
  compact,
}: {
  entry: DiaryEntry;
  isDark: boolean;
  onNavigate: (page: Page, id?: string) => void;
  onToggleFavorite: (id: string) => void;
  compact?: boolean;
}) {
  const dateObj = new Date(entry.date);
  const month = dateObj.toLocaleDateString('en-US', { month: 'short' });
  const day = dateObj.getDate();

  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={() => onNavigate('entry-detail', entry.id)}
      className={`rounded-2xl p-4 flex items-center gap-3.5 cursor-pointer transition-all ${
        isDark
          ? 'bg-lavender-900/30 border border-lavender-700/20 active:bg-lavender-900/50'
          : 'bg-white/80 border border-lavender-100/60 shadow-sm active:shadow-md'
      }`}
    >
      {/* Date Badge */}
      <div className={`w-[52px] h-[52px] rounded-xl flex flex-col items-center justify-center shrink-0 ${
        isDark ? 'bg-lavender-800/50' : 'bg-gradient-to-br from-lavender-50 to-sky-50'
      }`}>
        <span className={`text-[10px] font-semibold uppercase tracking-wide ${isDark ? 'text-lavender-300' : 'text-lavender-500'}`}>
          {month}
        </span>
        <span className={`text-[17px] font-bold -mt-0.5 ${isDark ? 'text-white' : 'text-gray-800'}`}>
          {day}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className={`font-semibold text-sm truncate ${isDark ? 'text-white' : 'text-gray-800'}`}>
            {entry.title || 'Untitled Entry'}
          </h3>
          {entry.mood && <span className="text-sm shrink-0">{MOOD_EMOJIS[entry.mood]}</span>}
        </div>
        {!compact && (
          <p className={`text-xs mt-0.5 line-clamp-2 leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            {entry.content.replace(/<[^>]*>/g, '').substring(0, 100) || 'No content'}
          </p>
        )}
        {entry.tags.length > 0 && (
          <div className="flex gap-1.5 mt-1.5 flex-wrap">
            {entry.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className={`text-[9px] px-2 py-0.5 rounded-full font-semibold tracking-wide ${
                  isDark ? 'bg-lavender-800/50 text-lavender-300' : 'bg-lavender-50 text-lavender-500'
                }`}
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-col items-center gap-2 shrink-0">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(entry.id);
          }}
          className="p-1"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              entry.isFavorite ? 'text-blush-400 fill-blush-400' : isDark ? 'text-gray-600' : 'text-gray-300'
            }`}
          />
        </button>
        <ChevronRight className={`w-4 h-4 ${isDark ? 'text-gray-600' : 'text-gray-300'}`} />
      </div>
    </motion.div>
  );
}
