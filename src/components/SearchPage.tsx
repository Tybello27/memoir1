import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Search, Calendar, Heart, SlidersHorizontal } from 'lucide-react';
import { AppData, DiaryEntry, Mood, MOOD_EMOJIS, Page } from '../types';

interface Props {
  data: AppData;
  onNavigate: (page: Page, id?: string) => void;
  onToggleFavorite: (id: string) => void;
  isDark: boolean;
}

type FilterType = 'all' | 'date' | 'mood' | 'tags';

const moods: Mood[] = ['amazing', 'happy', 'neutral', 'sad', 'awful'];

export default function SearchPage({ data, onNavigate, onToggleFavorite, isDark }: Props) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [showFilters, setShowFilters] = useState(true);

  const filteredEntries = useMemo(() => {
    let entries = [...data.entries];

    if (query.trim()) {
      const q = query.toLowerCase();
      entries = entries.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.content.replace(/<[^>]*>/g, '').toLowerCase().includes(q) ||
          e.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (filter === 'mood' && selectedMood) {
      entries = entries.filter((e) => e.mood === selectedMood);
    }

    if (filter === 'date') {
      if (dateFrom) entries = entries.filter((e) => e.date >= dateFrom);
      if (dateTo) entries = entries.filter((e) => e.date <= dateTo + 'T23:59:59');
    }

    return entries;
  }, [data.entries, query, filter, selectedMood, dateFrom, dateTo]);

  const filters: { type: FilterType; label: string }[] = [
    { type: 'all', label: 'All' },
    { type: 'date', label: 'Date Range' },
    { type: 'mood', label: 'Mood' },
    { type: 'tags', label: 'Category/Tags' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      className="min-h-screen min-h-dvh pb-28 max-w-lg mx-auto"
    >
      {/* Header */}
      <div className={`sticky top-0 z-40 px-4 py-3 flex items-center gap-3 ${
        isDark ? 'glass-dark' : 'glass-light'
      }`}>
        <button onClick={() => onNavigate('home')} className="p-2 -ml-2">
          <ArrowLeft className={`w-5 h-5 ${isDark ? 'text-white' : 'text-gray-700'}`} />
        </button>
        <h1 className={`text-lg font-serif font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
          Search 🔍
        </h1>
      </div>

      <div className="px-5 mt-3">
        {/* Search Bar */}
        <div className={`flex items-center gap-3 rounded-2xl px-4 py-3.5 transition-all ${
          isDark ? 'bg-lavender-900/30 border border-lavender-700/20 focus-within:border-lavender-500/50' : 'bg-white/90 border border-lavender-100/60 shadow-sm focus-within:border-lavender-300 focus-within:shadow-md'
        }`}>
          <Search className={`w-5 h-5 shrink-0 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search past entries..."
            className={`flex-1 text-sm bg-transparent outline-none ${
              isDark ? 'text-white placeholder-gray-500' : 'text-gray-700 placeholder-gray-400'
            }`}
          />
          <button onClick={() => setShowFilters(!showFilters)}>
            <SlidersHorizontal className={`w-4 h-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
          </button>
        </div>

        {/* Filter Chips */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <div className="flex gap-2 mt-3 overflow-x-auto pb-1 scrollbar-hide">
                {filters.map((f) => (
                  <button
                    key={f.type}
                    onClick={() => setFilter(f.type)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                      filter === f.type
                        ? 'gradient-accent text-white shadow-sm'
                        : isDark
                        ? 'bg-lavender-900/30 text-gray-400 border border-lavender-700/20'
                        : 'bg-white text-gray-500 border border-lavender-100/60'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Date Filter */}
              {filter === 'date' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="flex gap-3 mt-3"
                >
                  <div className="flex-1">
                    <label className={`text-[10px] font-semibold uppercase tracking-wider mb-1 block ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>From</label>
                    <input
                      type="date"
                      value={dateFrom}
                      onChange={(e) => setDateFrom(e.target.value)}
                      className={`w-full text-sm px-3 py-2.5 rounded-xl outline-none ${
                        isDark ? 'bg-lavender-900/30 border border-lavender-700/20 text-white' : 'bg-white border border-lavender-100/60 text-gray-700 shadow-sm'
                      }`}
                    />
                  </div>
                  <div className="flex-1">
                    <label className={`text-[10px] font-semibold uppercase tracking-wider mb-1 block ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>To</label>
                    <input
                      type="date"
                      value={dateTo}
                      onChange={(e) => setDateTo(e.target.value)}
                      className={`w-full text-sm px-3 py-2.5 rounded-xl outline-none ${
                        isDark ? 'bg-lavender-900/30 border border-lavender-700/20 text-white' : 'bg-white border border-lavender-100/60 text-gray-700 shadow-sm'
                      }`}
                    />
                  </div>
                </motion.div>
              )}

              {/* Mood Filter */}
              {filter === 'mood' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="flex gap-2 mt-3 justify-center"
                >
                  {moods.map((m) => (
                    <motion.button
                      key={m}
                      whileTap={{ scale: 0.85 }}
                      onClick={() => setSelectedMood(selectedMood === m ? null : m)}
                      className={`text-2xl p-2.5 rounded-xl transition-all ${
                        selectedMood === m
                          ? isDark
                            ? 'bg-lavender-700/50 ring-2 ring-lavender-400 shadow-md'
                            : 'bg-lavender-100 ring-2 ring-lavender-400 shadow-md'
                          : isDark ? 'bg-lavender-900/20' : 'bg-gray-50'
                      }`}
                    >
                      {MOOD_EMOJIS[m]}
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results Count */}
        <div className="mt-5 mb-3">
          <p className={`text-xs font-semibold ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            {filteredEntries.length} {filteredEntries.length === 1 ? 'entry' : 'entries'} found
          </p>
        </div>

        {/* Results */}
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filteredEntries.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`rounded-3xl p-10 text-center ${
                  isDark ? 'bg-lavender-900/30 border border-lavender-700/20' : 'bg-white/80 border border-lavender-100/60 shadow-sm'
                }`}
              >
                <img src="/images/empty-journal.png" alt="" className="w-24 h-24 mx-auto mb-4 opacity-60" />
                <h3 className={`text-base font-serif font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                  No results found
                </h3>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  Try different keywords or filters
                </p>
              </motion.div>
            ) : (
              filteredEntries.map((entry, i) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.03 }}
                >
                  <SearchCard
                    entry={entry}
                    isDark={isDark}
                    onNavigate={onNavigate}
                    onToggleFavorite={onToggleFavorite}
                  />
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

function SearchCard({
  entry,
  isDark,
  onNavigate,
  onToggleFavorite,
}: {
  entry: DiaryEntry;
  isDark: boolean;
  onNavigate: (page: Page, id?: string) => void;
  onToggleFavorite: (id: string) => void;
}) {
  const dateStr = new Date(entry.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={() => onNavigate('entry-detail', entry.id)}
      className={`rounded-2xl p-4 cursor-pointer transition-all ${
        isDark
          ? 'bg-lavender-900/30 border border-lavender-700/20 active:bg-lavender-900/50'
          : 'bg-white/80 border border-lavender-100/60 shadow-sm active:shadow-md'
      }`}
    >
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
          isDark ? 'bg-lavender-800/50' : 'bg-gradient-to-br from-lavender-50 to-sky-50'
        }`}>
          <Calendar className={`w-4 h-4 ${isDark ? 'text-lavender-300' : 'text-lavender-500'}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className={`font-semibold text-sm truncate ${isDark ? 'text-white' : 'text-gray-800'}`}>
              {entry.title || 'Untitled'}
            </h4>
            {entry.mood && <span className="text-sm shrink-0">{MOOD_EMOJIS[entry.mood]}</span>}
          </div>
          <p className={`text-[10px] mt-0.5 font-medium ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{dateStr}</p>
          <p className={`text-xs mt-1.5 line-clamp-2 leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            {entry.content.replace(/<[^>]*>/g, '').substring(0, 150) || 'No content'}
          </p>
          {entry.tags.length > 0 && (
            <div className="flex gap-1.5 mt-2 flex-wrap">
              {entry.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className={`text-[9px] px-2 py-0.5 rounded-full font-semibold ${
                    isDark ? 'bg-lavender-800/50 text-lavender-300' : 'bg-lavender-50 text-lavender-500'
                  }`}
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(entry.id);
          }}
          className="p-1 ml-1 shrink-0"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              entry.isFavorite ? 'text-blush-400 fill-blush-400' : isDark ? 'text-gray-600' : 'text-gray-300'
            }`}
          />
        </button>
      </div>
    </motion.div>
  );
}
