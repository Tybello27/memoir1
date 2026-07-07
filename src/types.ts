export type Mood = 'amazing' | 'happy' | 'neutral' | 'sad' | 'awful';

export interface DiaryEntry {
  id: string;
  title: string;
  content: string;
  date: string; // ISO date string
  mood?: Mood;
  tags: string[];
  photos: string[]; // base64 strings
  voiceNotes: string[]; // base64 strings
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MoodCheckIn {
  date: string; // YYYY-MM-DD
  mood: Mood;
  note?: string;
}

export interface AppData {
  version: string;
  entries: DiaryEntry[];
  moodCheckIns: MoodCheckIn[];
  onboardingComplete: boolean;
  theme: 'light' | 'dark';
  streak: {
    current: number;
    longest: number;
    lastWriteDate: string;
  };
  reminderTime?: string;
  reminderEnabled: boolean;
}

export type Page = 'home' | 'calendar' | 'search' | 'profile' | 'new-entry' | 'edit-entry' | 'entry-detail' | 'mood-insights' | 'onboarding';

export const MOOD_EMOJIS: Record<Mood, string> = {
  amazing: '🤩',
  happy: '😊',
  neutral: '😐',
  sad: '😢',
  awful: '😞',
};

export const MOOD_COLORS: Record<Mood, string> = {
  amazing: '#FFD700',
  happy: '#7cc4fa',
  neutral: '#9b87f5',
  sad: '#ff99b8',
  awful: '#ff6b96',
};

export const MOOD_LABELS: Record<Mood, string> = {
  amazing: 'Amazing',
  happy: 'Happy',
  neutral: 'Neutral',
  sad: 'Sad',
  awful: 'Awful',
};
