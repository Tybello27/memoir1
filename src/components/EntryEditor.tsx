import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Image,
  Mic,
  Bold,
  Italic,
  Underline,
  List,
  X,
  MicOff,
} from 'lucide-react';
import { DiaryEntry, Mood, MOOD_EMOJIS, Page } from '../types';

interface Props {
  existingEntry?: DiaryEntry;
  onSave: (entry: Omit<DiaryEntry, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdate?: (id: string, updates: Partial<DiaryEntry>) => void;
  onNavigate: (page: Page) => void;
  isDark: boolean;
}

const moods: Mood[] = ['amazing', 'happy', 'neutral', 'sad', 'awful'];
const MOOD_NAMES: Record<Mood, string> = {
  amazing: 'Amazing',
  happy: 'Happy',
  neutral: 'Okay',
  sad: 'Sad',
  awful: 'Awful',
};

const QUICK_TAGS = ['Gratitude', 'Morning', 'Evening', 'Work', 'Travel', 'Health', 'Goals', 'Dreams', 'Family', 'Self-care'];

export default function EntryEditor({ existingEntry, onSave, onUpdate, onNavigate, isDark }: Props) {
  const [title, setTitle] = useState(existingEntry?.title || '');
  const [content, setContent] = useState(existingEntry?.content || '');
  const [mood, setMood] = useState<Mood | undefined>(existingEntry?.mood);
  const [tags, setTags] = useState<string[]>(existingEntry?.tags || []);
  const [photos, setPhotos] = useState<string[]>(existingEntry?.photos || []);
  const [voiceNotes, setVoiceNotes] = useState<string[]>(existingEntry?.voiceNotes || []);
  const [tagInput, setTagInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const handleSave = () => {
    const entryContent = editorRef.current?.innerHTML || content;
    if (existingEntry && onUpdate) {
      onUpdate(existingEntry.id, {
        title,
        content: entryContent,
        mood,
        tags,
        photos,
        voiceNotes,
      });
    } else {
      onSave({
        title,
        content: entryContent,
        date: new Date().toISOString(),
        mood,
        tags,
        photos,
        voiceNotes,
        isFavorite: existingEntry?.isFavorite || false,
      });
    }
  };

  const addTag = (t?: string) => {
    const tag = (t || tagInput).trim().replace(/^#/, '');
    if (tag && !tags.includes(tag)) {
      setTags([...tags, tag]);
    }
    setTagInput('');
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.result) {
          setPhotos((prev) => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const toggleRecording = async () => {
    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.onload = () => {
          if (reader.result) {
            setVoiceNotes((prev) => [...prev, reader.result as string]);
          }
        };
        reader.readAsDataURL(blob);
        stream.getTracks().forEach((t) => t.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch {
      alert('Microphone access is needed for voice notes.');
    }
  };

  const execCommand = (command: string) => {
    document.execCommand(command, false);
    editorRef.current?.focus();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen min-h-dvh pb-8 max-w-lg mx-auto"
    >
      {/* Header */}
      <div className={`sticky top-0 z-40 px-4 py-3 flex items-center justify-between ${
        isDark ? 'glass-dark' : 'glass-light'
      }`}>
        <button onClick={() => onNavigate('home')} className="p-2 -ml-2">
          <ArrowLeft className={`w-5 h-5 ${isDark ? 'text-white' : 'text-gray-700'}`} />
        </button>
        <h1 className={`text-lg font-serif font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
          {existingEntry ? 'Edit Entry' : 'New Diary Entry'} 📝
        </h1>
        <div className="w-9" />
      </div>

      <div className="px-5 mt-5 space-y-6">
        {/* Title */}
        <div>
          <label className={`text-xs font-semibold uppercase tracking-wider mb-2 block ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Give your entry a title..."
            className={`w-full text-xl font-serif font-bold bg-transparent outline-none pb-2 border-b ${
              isDark ? 'text-white placeholder-gray-600 border-lavender-700/30' : 'text-gray-800 placeholder-gray-400 border-lavender-100'
            }`}
          />
        </div>

        {/* Mood Selector */}
        <div>
          <label className={`text-xs font-semibold uppercase tracking-wider mb-3 block ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            How are you feeling?
          </label>
          <div className="flex gap-2 justify-between">
            {moods.map((m) => (
              <motion.button
                key={m}
                whileTap={{ scale: 0.85 }}
                onClick={() => setMood(mood === m ? undefined : m)}
                className={`flex flex-col items-center gap-1 p-2.5 rounded-2xl flex-1 transition-all ${
                  mood === m
                    ? isDark
                      ? 'bg-lavender-700/50 ring-2 ring-lavender-400 shadow-md'
                      : 'bg-lavender-100 ring-2 ring-lavender-400 shadow-md shadow-lavender-200/50'
                    : isDark
                    ? 'bg-lavender-900/20'
                    : 'bg-gray-50'
                }`}
              >
                <span className="text-2xl">{MOOD_EMOJIS[m]}</span>
                <span className={`text-[9px] font-semibold ${
                  mood === m
                    ? isDark ? 'text-lavender-200' : 'text-lavender-600'
                    : isDark ? 'text-gray-500' : 'text-gray-400'
                }`}>{MOOD_NAMES[m]}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Rich Text Editor */}
        <div>
          <label className={`text-xs font-semibold uppercase tracking-wider mb-2 block ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            Your thoughts
          </label>
          {/* Toolbar */}
          <div className={`flex gap-0.5 mb-2 p-1.5 rounded-xl ${
            isDark ? 'bg-lavender-900/40' : 'bg-gray-50 border border-lavender-100/60'
          }`}>
            {[
              { cmd: 'bold', icon: Bold },
              { cmd: 'italic', icon: Italic },
              { cmd: 'underline', icon: Underline },
              { cmd: 'insertUnorderedList', icon: List },
            ].map(({ cmd, icon: Icon }) => (
              <button
                key={cmd}
                onClick={() => execCommand(cmd)}
                className={`p-2 rounded-lg transition-colors ${
                  isDark ? 'hover:bg-lavender-800/50 active:bg-lavender-700/50 text-gray-300' : 'hover:bg-white active:bg-lavender-50 text-gray-500'
                }`}
              >
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>
          {/* Editor */}
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            onInput={() => {
              if (editorRef.current) setContent(editorRef.current.innerHTML);
            }}
            dangerouslySetInnerHTML={{ __html: content }}
            data-placeholder="Write your thoughts, feelings, and memories here..."
            className={`w-full min-h-[220px] p-4 rounded-2xl text-sm leading-relaxed outline-none focus:ring-2 focus:ring-lavender-300/50 transition-all ${
              isDark
                ? 'bg-lavender-900/30 border border-lavender-700/20 text-gray-200'
                : 'bg-white border border-lavender-100/80 text-gray-700 shadow-sm'
            }`}
            style={{ wordBreak: 'break-word' }}
          />
        </div>

        {/* Photo Attachments */}
        <div>
          <label className={`text-xs font-semibold uppercase tracking-wider mb-3 block ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            Attachments
          </label>

          {/* Photos Preview */}
          {photos.length > 0 && (
            <div className="flex gap-2 flex-wrap mb-3">
              {photos.map((photo, i) => (
                <div key={i} className="relative w-20 h-20 rounded-xl overflow-hidden shadow-sm">
                  <img src={photo} alt="" className="w-full h-full object-cover" />
                  <button
                    onClick={() => removePhoto(i)}
                    className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/60 flex items-center justify-center"
                  >
                    <X className="w-3 h-3 text-white" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Voice Notes Preview */}
          {voiceNotes.length > 0 && (
            <div className="space-y-2 mb-3">
              {voiceNotes.map((note, i) => (
                <div key={i} className={`flex items-center gap-2 p-2 rounded-xl ${
                  isDark ? 'bg-lavender-900/30' : 'bg-gray-50'
                }`}>
                  <span className="text-sm">🎙️</span>
                  <audio controls src={note} className="flex-1 h-8" />
                  <button
                    onClick={() => setVoiceNotes(voiceNotes.filter((_, j) => j !== i))}
                    className="p-1"
                  >
                    <X className={`w-4 h-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Attachment Buttons */}
          <div className="flex gap-3">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => fileInputRef.current?.click()}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isDark ? 'bg-lavender-900/40 text-lavender-300 border border-lavender-700/20' : 'bg-lavender-50 text-lavender-600 border border-lavender-100/60'
              }`}
            >
              <Image className="w-4 h-4" />
              Photo
            </motion.button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handlePhotoUpload}
            />
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleRecording}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isRecording
                  ? 'bg-red-50 text-red-500 border border-red-200 animate-pulse'
                  : isDark
                  ? 'bg-lavender-900/40 text-lavender-300 border border-lavender-700/20'
                  : 'bg-lavender-50 text-lavender-600 border border-lavender-100/60'
              }`}
            >
              {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              {isRecording ? 'Stop' : 'Voice'}
            </motion.button>
          </div>
        </div>

        {/* Tags / Categories */}
        <div>
          <label className={`text-xs font-semibold uppercase tracking-wider mb-2 block ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            Tags / Categories
          </label>

          {/* Active Tags */}
          {tags.length > 0 && (
            <div className="flex gap-2 flex-wrap mb-3">
              {tags.map((tag) => (
                <motion.span
                  key={tag}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className={`text-xs px-3 py-1.5 rounded-full font-semibold flex items-center gap-1.5 ${
                    isDark ? 'bg-lavender-800/50 text-lavender-300' : 'bg-lavender-100 text-lavender-600'
                  }`}
                >
                  #{tag}
                  <button onClick={() => removeTag(tag)} className="hover:opacity-70">
                    <X className="w-3 h-3" />
                  </button>
                </motion.span>
              ))}
            </div>
          )}

          {/* Quick Tags */}
          <div className="flex gap-1.5 flex-wrap mb-3">
            {QUICK_TAGS.filter(t => !tags.includes(t)).slice(0, 6).map((tag) => (
              <button
                key={tag}
                onClick={() => addTag(tag)}
                className={`text-[11px] px-2.5 py-1 rounded-full font-medium transition-colors ${
                  isDark ? 'bg-lavender-900/20 text-gray-500 hover:bg-lavender-800/40 hover:text-lavender-300' : 'bg-gray-50 text-gray-400 hover:bg-lavender-50 hover:text-lavender-500'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>

          {/* Custom Tag Input */}
          <div className="flex gap-2">
            <input
              id="tagInput"
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addTag();
                }
              }}
              placeholder="Add custom tag..."
              className={`flex-1 text-sm px-4 py-2.5 rounded-xl outline-none transition-all focus:ring-2 focus:ring-lavender-300/50 ${
                isDark
                  ? 'bg-lavender-900/30 border border-lavender-700/20 text-white placeholder-gray-600'
                  : 'bg-white border border-lavender-100/80 text-gray-700 placeholder-gray-400 shadow-sm'
              }`}
            />
            <button
              onClick={() => addTag()}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                isDark ? 'bg-lavender-700 text-white' : 'bg-lavender-400 text-white shadow-sm'
              }`}
            >
              Add
            </button>
          </div>
        </div>

        {/* Save Button */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleSave}
          className="w-full py-4 rounded-2xl gradient-accent text-white font-semibold text-[15px] shadow-xl shadow-lavender-400/25 mt-2"
        >
          Save & Close ✨
        </motion.button>

        <div className="h-4" />
      </div>
    </motion.div>
  );
}
