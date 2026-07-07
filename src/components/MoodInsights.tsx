import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, TrendingUp, BarChart3 } from 'lucide-react';
import { AppData, Mood, MOOD_EMOJIS, MOOD_LABELS, MOOD_COLORS, Page } from '../types';

interface Props {
  data: AppData;
  onNavigate: (page: Page) => void;
  isDark: boolean;
}

const moods: Mood[] = ['amazing', 'happy', 'neutral', 'sad', 'awful'];
const weekDaysFull = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

export default function MoodInsights({ data, onNavigate, isDark }: Props) {
  const last7DaysMoods = useMemo(() => {
    const results: { day: string; mood?: Mood; count: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const dayName = weekDaysFull[(d.getDay() + 6) % 7];
      const checkIn = data.moodCheckIns.find((m) => m.date === dateStr);
      const dayEntries = data.entries.filter((e) => e.date.startsWith(dateStr));
      results.push({
        day: dayName,
        mood: checkIn?.mood,
        count: dayEntries.length,
      });
    }
    return results;
  }, [data.moodCheckIns, data.entries]);

  const moodDistribution = useMemo(() => {
    const dist: Record<Mood, number> = {
      amazing: 0, happy: 0, neutral: 0, sad: 0, awful: 0,
    };
    data.moodCheckIns.forEach((m) => dist[m.mood]++);
    return dist;
  }, [data.moodCheckIns]);

  const totalCheckIns = data.moodCheckIns.length;

  const moodToNumeric = (mood?: Mood): number => {
    if (!mood) return 0;
    const map: Record<Mood, number> = { awful: 1, sad: 2, neutral: 3, happy: 4, amazing: 5 };
    return map[mood];
  };

  const avgMood = useMemo(() => {
    if (totalCheckIns === 0) return 0;
    const sum = data.moodCheckIns.reduce((acc, m) => acc + moodToNumeric(m.mood), 0);
    return sum / totalCheckIns;
  }, [data.moodCheckIns, totalCheckIns]);

  const avgMoodLabel = avgMood >= 4.5 ? 'Amazing' : avgMood >= 3.5 ? 'Happy' : avgMood >= 2.5 ? 'Okay' : avgMood >= 1.5 ? 'Could be better' : avgMood > 0 ? 'Needs attention' : 'No data';

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };
  const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="min-h-screen min-h-dvh pb-28 max-w-lg mx-auto"
    >
      {/* Header */}
      <div className={`sticky top-0 z-40 px-4 py-3 flex items-center justify-between ${
        isDark ? 'glass-dark' : 'glass-light'
      }`}>
        <button onClick={() => onNavigate('calendar')} className="p-2 -ml-2">
          <ArrowLeft className={`w-5 h-5 ${isDark ? 'text-white' : 'text-gray-700'}`} />
        </button>
        <h1 className={`text-lg font-serif font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
          Mood Insights 📊
        </h1>
        <div className="w-9" />
      </div>

      <div className="px-5 mt-4 space-y-5">
        {/* Overview Cards */}
        <motion.div variants={item} className="grid grid-cols-2 gap-3">
          <div className={`rounded-2xl p-4 text-center ${
            isDark ? 'bg-lavender-900/30 border border-lavender-700/20' : 'bg-white/80 border border-lavender-100/60 shadow-sm'
          }`}>
            <p className="text-2xl mb-1">
              {avgMood >= 4 ? '😊' : avgMood >= 3 ? '😐' : avgMood > 0 ? '😢' : '🤔'}
            </p>
            <p className={`text-xs font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
              {avgMoodLabel}
            </p>
            <p className={`text-[10px] mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              Average Mood
            </p>
          </div>
          <div className={`rounded-2xl p-4 text-center ${
            isDark ? 'bg-lavender-900/30 border border-lavender-700/20' : 'bg-white/80 border border-lavender-100/60 shadow-sm'
          }`}>
            <p className={`text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-800'}`}>
              {totalCheckIns}
            </p>
            <p className={`text-xs font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
              Check-ins
            </p>
            <p className={`text-[10px] mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              Total Logged
            </p>
          </div>
        </motion.div>

        {/* Mood Trends Line Chart */}
        <motion.div variants={item} className={`rounded-3xl p-5 ${
          isDark ? 'bg-lavender-900/30 border border-lavender-700/20' : 'bg-white/90 border border-lavender-100/60 shadow-sm'
        }`}>
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className={`w-4 h-4 ${isDark ? 'text-lavender-400' : 'text-lavender-500'}`} />
            <h3 className={`text-base font-serif font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
              Mood History & Trends
            </h3>
          </div>
          <p className={`text-xs mb-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Historical trends over the last 7 days</p>

          <div className="relative h-36 mb-3">
            <svg className="w-full h-full" viewBox="0 0 280 130" preserveAspectRatio="none">
              <defs>
                <linearGradient id="moodGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#9b87f5" />
                  <stop offset="50%" stopColor="#7cc4fa" />
                  <stop offset="100%" stopColor="#ff99b8" />
                </linearGradient>
                <linearGradient id="moodFillGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#9b87f5" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#9b87f5" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              {/* Horizontal grid lines */}
              {[0, 1, 2, 3, 4].map((i) => (
                <line key={i} x1="0" y1={110 - i * 22} x2="280" y2={110 - i * 22}
                  stroke={isDark ? '#ffffff08' : '#00000006'} strokeWidth="1" />
              ))}
              {/* Y-axis labels */}
              {['😞', '😢', '😐', '😊', '🤩'].map((emoji, i) => (
                <text key={i} x="0" y={115 - i * 22} fontSize="10" textAnchor="start">{emoji}</text>
              ))}
              {/* Fill area */}
              {last7DaysMoods.some(d => d.mood) && (
                <path
                  d={`M ${last7DaysMoods
                    .map((d, i) => {
                      const x = i * 38 + 30;
                      const y = d.mood ? 110 - ((moodToNumeric(d.mood) - 1) / 4) * 88 : 110;
                      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                    })
                    .join(' ')} L ${30 + 6 * 38} 110 L 30 110 Z`}
                  fill="url(#moodFillGrad)"
                />
              )}
              {/* Line */}
              {last7DaysMoods.some(d => d.mood) && (
                <path
                  d={last7DaysMoods
                    .filter(d => d.mood)
                    .map((d, i) => {
                      const origIdx = last7DaysMoods.indexOf(d);
                      const x = origIdx * 38 + 30;
                      const y = 110 - ((moodToNumeric(d.mood) - 1) / 4) * 88;
                      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                    })
                    .join(' ')}
                  fill="none" stroke="url(#moodGrad)" strokeWidth="2.5"
                  strokeLinecap="round" strokeLinejoin="round"
                />
              )}
              {/* Dots */}
              {last7DaysMoods.map((d, i) => {
                if (!d.mood) return null;
                const x = i * 38 + 30;
                const y = 110 - ((moodToNumeric(d.mood) - 1) / 4) * 88;
                return (
                  <g key={i}>
                    <circle cx={x} cy={y} r="6" fill={isDark ? '#2a2440' : 'white'} />
                    <circle cx={x} cy={y} r="4" fill="white" stroke="#9b87f5" strokeWidth="2" />
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="flex justify-between px-3">
            {last7DaysMoods.map((d, i) => (
              <span key={i} className={`text-[10px] font-medium ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                {d.day}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Daily Activities Bar Chart */}
        <motion.div variants={item} className={`rounded-3xl p-5 ${
          isDark ? 'bg-lavender-900/30 border border-lavender-700/20' : 'bg-white/90 border border-lavender-100/60 shadow-sm'
        }`}>
          <div className="flex items-center gap-2 mb-1">
            <BarChart3 className={`w-4 h-4 ${isDark ? 'text-lavender-400' : 'text-lavender-500'}`} />
            <h3 className={`text-base font-serif font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
              Daily Activities
            </h3>
          </div>
          <p className={`text-xs mb-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Journal entries per day this week</p>

          <div className="h-36 flex items-end justify-between gap-2 px-2">
            {last7DaysMoods.map((d, i) => {
              const maxCount = Math.max(...last7DaysMoods.map((x) => x.count), 1);
              const height = (d.count / maxCount) * 100;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                  <span className={`text-[11px] font-bold ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                    {d.count}
                  </span>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.max(height, 6)}%` }}
                    transition={{ delay: i * 0.08, duration: 0.6, ease: 'easeOut' }}
                    className="w-full rounded-t-xl gradient-accent"
                    style={{ opacity: 0.5 + (height / 100) * 0.5 }}
                  />
                </div>
              );
            })}
          </div>
          <div className="flex justify-between px-2 mt-2">
            {last7DaysMoods.map((d, i) => (
              <span key={i} className={`text-[10px] font-medium flex-1 text-center ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                {d.day}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Mood Distribution */}
        <motion.div variants={item} className={`rounded-3xl p-5 ${
          isDark ? 'bg-lavender-900/30 border border-lavender-700/20' : 'bg-white/90 border border-lavender-100/60 shadow-sm'
        }`}>
          <h3 className={`text-base font-serif font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>
            😊 Mood Distribution
          </h3>
          
          {totalCheckIns === 0 ? (
            <div className="text-center py-6">
              <p className="text-4xl mb-3">📊</p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                Start checking in your mood daily to see insights!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {moods.map((mood) => {
                const count = moodDistribution[mood];
                const pct = totalCheckIns > 0 ? (count / totalCheckIns) * 100 : 0;
                return (
                  <div key={mood} className="flex items-center gap-3">
                    <span className="text-xl w-8 text-center">{MOOD_EMOJIS[mood]}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className={`text-xs font-semibold ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                          {MOOD_LABELS[mood]}
                        </span>
                        <span className={`text-[11px] font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                          {count} ({pct.toFixed(0)}%)
                        </span>
                      </div>
                      <div className={`h-2.5 rounded-full overflow-hidden ${isDark ? 'bg-lavender-900/50' : 'bg-gray-100'}`}>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: MOOD_COLORS[mood] }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Insights Summary */}
        {totalCheckIns > 0 && (
          <motion.div variants={item} className={`rounded-3xl p-5 ${
            isDark
              ? 'bg-gradient-to-r from-lavender-900/40 to-sky-900/30 border border-lavender-700/20'
              : 'bg-gradient-to-r from-lavender-50 to-sky-50 border border-lavender-100/60'
          }`}>
            <h3 className={`text-base font-serif font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
              ✨ Your Emotional Journey
            </h3>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              {avgMood >= 4
                ? "You've been having a wonderful week, Susan! Your positive energy is shining through your journal entries. Keep embracing the joy! 🌟"
                : avgMood >= 3
                ? "You're navigating through life's ups and downs with resilience, Susan. Remember, balanced emotions show strength and self-awareness. 💪"
                : avgMood > 0
                ? "It looks like you've had some challenging days, Susan. Remember that it's okay to feel this way. Journaling is a wonderful way to process your emotions. 💜"
                : "Start logging your moods to get personalized emotional insights here, Susan! 📝"}
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
