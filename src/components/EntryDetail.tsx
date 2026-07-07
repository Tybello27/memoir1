import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Edit3, Trash2, Calendar, Tag as TagIcon, Image, Mic } from 'lucide-react';
import { DiaryEntry, MOOD_EMOJIS, MOOD_LABELS, Page } from '../types';

interface Props {
  entry: DiaryEntry;
  onNavigate: (page: Page, id?: string) => void;
  onToggleFavorite: (id: string) => void;
  onDelete: (id: string) => void;
  isDark: boolean;
}

export default function EntryDetail({ entry, onNavigate, onToggleFavorite, onDelete, isDark }: Props) {
  const dateObj = new Date(entry.date);
  const dateStr = dateObj.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const timeStr = dateObj.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this entry? This action cannot be undone.')) {
      onDelete(entry.id);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen min-h-dvh pb-24 max-w-lg mx-auto"
    >
      {/* Header */}
      <div className={`sticky top-0 z-40 px-4 py-3 flex items-center justify-between ${
        isDark ? 'glass-dark' : 'glass-light'
      }`}>
        <button onClick={() => onNavigate('home')} className="p-2 -ml-2">
          <ArrowLeft className={`w-5 h-5 ${isDark ? 'text-white' : 'text-gray-700'}`} />
        </button>
        <div className="flex items-center gap-1">
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => onToggleFavorite(entry.id)}
            className="p-2"
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                entry.isFavorite ? 'text-blush-400 fill-blush-400' : isDark ? 'text-gray-400' : 'text-gray-500'
              }`}
            />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => onNavigate('edit-entry', entry.id)}
            className="p-2"
          >
            <Edit3 className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={handleDelete}
            className="p-2"
          >
            <Trash2 className="w-5 h-5 text-red-400" />
          </motion.button>
        </div>
      </div>

      <div className="px-5 mt-4">
        {/* Mood Badge */}
        {entry.mood && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4 ${
              isDark ? 'bg-lavender-800/40 border border-lavender-700/30' : 'bg-lavender-50 border border-lavender-100/60'
            }`}
          >
            <span className="text-lg">{MOOD_EMOJIS[entry.mood]}</span>
            <span className={`text-sm font-medium ${isDark ? 'text-lavender-200' : 'text-lavender-600'}`}>
              Feeling {MOOD_LABELS[entry.mood]}
            </span>
          </motion.div>
        )}

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`text-[26px] font-serif font-bold mb-2 leading-tight ${isDark ? 'text-white' : 'text-gray-800'}`}
        >
          {entry.title || 'Untitled Entry'}
        </motion.h1>

        {/* Date */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className={`flex items-center gap-2 mb-5 text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>{dateStr}</span>
          <span>•</span>
          <span>{timeStr}</span>
        </motion.div>

        {/* Tags */}
        {entry.tags.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex gap-2 flex-wrap mb-5"
          >
            {entry.tags.map((tag) => (
              <span
                key={tag}
                className={`text-xs px-3 py-1.5 rounded-full font-semibold flex items-center gap-1 ${
                  isDark ? 'bg-lavender-800/40 text-lavender-300' : 'bg-lavender-50 text-lavender-500'
                }`}
              >
                <TagIcon className="w-3 h-3" />
                {tag}
              </span>
            ))}
          </motion.div>
        )}

        {/* Photos Gallery */}
        {entry.photos.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="mb-5"
          >
            <div className={`flex items-center gap-1.5 mb-2 text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              <Image className="w-3.5 h-3.5" />
              Photos
            </div>
            <div className={`grid ${entry.photos.length === 1 ? 'grid-cols-1' : 'grid-cols-2'} gap-2`}>
              {entry.photos.map((photo, i) => (
                <div key={i} className="rounded-2xl overflow-hidden aspect-square shadow-sm">
                  <img src={photo} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className={`rounded-2xl p-5 ${
            isDark
              ? 'bg-lavender-900/30 border border-lavender-700/20 text-gray-200'
              : 'bg-white/90 border border-lavender-100/60 text-gray-700 shadow-sm'
          }`}
        >
          <div
            className="prose prose-sm max-w-none leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: entry.content || '<p class="text-gray-400 italic">No content written.</p>',
            }}
          />
        </motion.div>

        {/* Voice Notes */}
        {entry.voiceNotes.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="mt-5"
          >
            <div className={`flex items-center gap-1.5 mb-2 text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              <Mic className="w-3.5 h-3.5" />
              Voice Notes
            </div>
            <div className="space-y-2">
              {entry.voiceNotes.map((note, i) => (
                <div key={i} className={`p-3 rounded-xl ${
                  isDark ? 'bg-lavender-900/30 border border-lavender-700/20' : 'bg-white border border-lavender-100/60 shadow-sm'
                }`}>
                  <audio controls src={note} className="w-full h-8" />
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Entry Info Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className={`mt-6 pt-4 border-t flex items-center justify-between text-[10px] ${
            isDark ? 'border-lavender-700/20 text-gray-500' : 'border-lavender-100/60 text-gray-400'
          }`}
        >
          <span>Created: {new Date(entry.createdAt).toLocaleDateString()}</span>
          <span>Updated: {new Date(entry.updatedAt).toLocaleDateString()}</span>
        </motion.div>
      </div>
    </motion.div>
  );
}
