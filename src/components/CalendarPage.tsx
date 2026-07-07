import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, BarChart3, Plus, Heart } from 'lucide-react';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
} from 'date-fns';
import { AppData, MOOD_EMOJIS, Page } from '../types';

interface Props {
  data: AppData;
  onNavigate: (page: Page, id?: string) => void;
  isDark: boolean;
}

export default function CalendarPage({ data, onNavigate, isDark }: Props) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const calStart = startOfWeek(monthStart, { weekStartsOn: 0 });
    const calEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
    return eachDayOfInterval({ start: calStart, end: calEnd });
  }, [currentMonth]);

  const entriesByDate = useMemo(() => {
    const map: Record<string, typeof data.entries> = {};
    data.entries.forEach((entry) => {
      const dateKey = entry.date.split('T')[0];
      if (!map[dateKey]) map[dateKey] = [];
      map[dateKey].push(entry);
    });
    return map;
  }, [data.entries]);

  const moodByDate = useMemo(() => {
    const map: Record<string, string> = {};
    data.moodCheckIns.forEach((m) => {
      map[m.date] = MOOD_EMOJIS[m.mood];
    });
    return map;
  }, [data.moodCheckIns]);

  const selectedDateEntries = selectedDate
    ? entriesByDate[format(selectedDate, 'yyyy-MM-dd')] || []
    : [];

  const dayNames = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      className="min-h-screen min-h-dvh pb-28 max-w-lg mx-auto"
    >
      {/* Header */}
      <div className={`sticky top-0 z-40 px-4 py-3 flex items-center justify-between ${
        isDark ? 'glass-dark' : 'glass-light'
      }`}>
        <button onClick={() => onNavigate('home')} className="p-2 -ml-2">
          <ArrowLeft className={`w-5 h-5 ${isDark ? 'text-white' : 'text-gray-700'}`} />
        </button>
        <h1 className={`text-lg font-serif font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
          Susan's Calendar 📅
        </h1>
        <button onClick={() => onNavigate('mood-insights')} className="p-2 -mr-2">
          <BarChart3 className={`w-5 h-5 ${isDark ? 'text-lavender-400' : 'text-lavender-500'}`} />
        </button>
      </div>

      <div className="px-5 mt-4">
        {/* Month Navigator */}
        <div className="flex items-center justify-between mb-5">
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
            className={`p-2.5 rounded-xl transition-colors ${
              isDark ? 'bg-lavender-900/40 active:bg-lavender-800/50' : 'bg-white shadow-sm active:shadow'
            }`}
          >
            <ChevronLeft className={`w-5 h-5 ${isDark ? 'text-white' : 'text-gray-700'}`} />
          </motion.button>
          <h2 className={`text-[17px] font-serif font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
            {format(currentMonth, 'MMMM yyyy')}
          </h2>
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
            className={`p-2.5 rounded-xl transition-colors ${
              isDark ? 'bg-lavender-900/40 active:bg-lavender-800/50' : 'bg-white shadow-sm active:shadow'
            }`}
          >
            <ChevronRight className={`w-5 h-5 ${isDark ? 'text-white' : 'text-gray-700'}`} />
          </motion.button>
        </div>

        {/* Calendar Grid */}
        <div className={`rounded-3xl p-4 ${
          isDark ? 'bg-lavender-900/30 border border-lavender-700/20' : 'bg-white/90 border border-lavender-100/60 shadow-sm'
        }`}>
          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {dayNames.map((d) => (
              <div key={d} className={`text-center text-[11px] font-bold py-2 ${
                isDark ? 'text-gray-400' : 'text-gray-500'
              }`}>
                {d}
              </div>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((day, i) => {
              const dateKey = format(day, 'yyyy-MM-dd');
              const hasEntries = !!entriesByDate[dateKey];
              const hasMood = !!moodByDate[dateKey];
              const isCurrentMonth = isSameMonth(day, currentMonth);
              const isToday = isSameDay(day, new Date());
              const isSelected = selectedDate && isSameDay(day, selectedDate);

              return (
                <motion.button
                  key={i}
                  whileTap={{ scale: 0.85 }}
                  onClick={() => setSelectedDate(day)}
                  className={`relative aspect-square flex flex-col items-center justify-center rounded-xl text-[13px] transition-all ${
                    isSelected
                      ? 'gradient-accent text-white font-bold shadow-md shadow-lavender-400/20'
                      : isToday
                      ? isDark
                        ? 'bg-lavender-700/40 text-lavender-200 font-bold ring-1 ring-lavender-500/50'
                        : 'bg-lavender-100 text-lavender-700 font-bold ring-1 ring-lavender-300'
                      : isCurrentMonth
                      ? isDark
                        ? 'text-gray-200 hover:bg-lavender-900/40'
                        : 'text-gray-700 hover:bg-lavender-50/80'
                      : isDark
                      ? 'text-gray-700'
                      : 'text-gray-300'
                  }`}
                >
                  <span className="relative">
                    {format(day, 'd')}
                  </span>
                  {/* Indicators */}
                  <div className="flex gap-0.5 absolute bottom-0.5">
                    {hasEntries && (
                      <div className={`w-1 h-1 rounded-full ${
                        isSelected ? 'bg-white/80' : isDark ? 'bg-lavender-400' : 'bg-lavender-400'
                      }`} />
                    )}
                    {hasMood && !hasEntries && (
                      <span className="text-[7px] leading-none">{moodByDate[dateKey]}</span>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-5">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('new-entry')}
            className={`flex-1 py-3 rounded-2xl text-sm font-semibold flex items-center justify-center gap-2 ${
              isDark ? 'bg-lavender-700 text-white' : 'bg-lavender-400 text-white shadow-sm'
            }`}
          >
            <Plus className="w-4 h-4" />
            Add Entry
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('mood-insights')}
            className={`flex-1 py-3 rounded-2xl text-sm font-semibold flex items-center justify-center gap-2 ${
              isDark ? 'bg-lavender-900/40 text-lavender-300 border border-lavender-700/20' : 'bg-white text-lavender-600 border border-lavender-100 shadow-sm'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Insights
          </motion.button>
        </div>

        {/* Selected Date Entries */}
        <AnimatePresence>
          {selectedDate && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-6"
            >
              <h3 className={`text-base font-serif font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                📖 {format(selectedDate, 'EEEE, MMMM d')}
              </h3>
              
              {selectedDateEntries.length === 0 ? (
                <div className={`rounded-2xl p-8 text-center ${
                  isDark ? 'bg-lavender-900/30 border border-lavender-700/20' : 'bg-white/80 border border-lavender-100/60 shadow-sm'
                }`}>
                  <p className="text-3xl mb-2">📝</p>
                  <p className={`text-sm mb-3 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    No entries for this date
                  </p>
                  <button
                    onClick={() => onNavigate('new-entry')}
                    className="text-sm font-semibold text-lavender-500 hover:text-lavender-600"
                  >
                    + Write an entry
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {selectedDateEntries.map((entry) => (
                    <motion.div
                      key={entry.id}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onNavigate('entry-detail', entry.id)}
                      className={`rounded-2xl p-4 cursor-pointer ${
                        isDark
                          ? 'bg-lavender-900/30 border border-lavender-700/20 active:bg-lavender-900/50'
                          : 'bg-white/80 border border-lavender-100/60 shadow-sm active:shadow-md'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-800'}`}>
                              {entry.title || 'Untitled'}
                            </h4>
                            {entry.mood && <span className="text-sm">{MOOD_EMOJIS[entry.mood]}</span>}
                          </div>
                          <p className={`text-xs mt-1 line-clamp-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                            {entry.content.replace(/<[^>]*>/g, '').substring(0, 120)}
                          </p>
                          <div className="flex items-center gap-3 mt-2">
                            {entry.photos.length > 0 && (
                              <span className={`text-[10px] font-medium ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                                📷 {entry.photos.length}
                              </span>
                            )}
                            {entry.tags.length > 0 && (
                              <span className={`text-[10px] font-medium ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                                🏷️ {entry.tags.length}
                              </span>
                            )}
                            {entry.voiceNotes.length > 0 && (
                              <span className={`text-[10px] font-medium ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                                🎙️ {entry.voiceNotes.length}
                              </span>
                            )}
                          </div>
                        </div>
                        {entry.isFavorite && (
                          <Heart className="w-4 h-4 text-blush-400 fill-blush-400 shrink-0 ml-2" />
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
