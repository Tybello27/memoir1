import { AppData, DiaryEntry, MoodCheckIn } from './types';

const STORAGE_KEY = 'memoir.data.v1';

const defaultData: AppData = {
  version: '1',
  entries: [],
  moodCheckIns: [],
  onboardingComplete: false,
  theme: 'light',
  streak: {
    current: 0,
    longest: 0,
    lastWriteDate: '',
  },
  reminderEnabled: false,
};

export function loadData(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultData };
    const data = JSON.parse(raw) as AppData;
    return { ...defaultData, ...data };
  } catch {
    return { ...defaultData };
  }
}

export function saveData(data: AppData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save data:', e);
  }
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}

export function addEntry(data: AppData, entry: Omit<DiaryEntry, 'id' | 'createdAt' | 'updatedAt'>): AppData {
  const now = new Date().toISOString();
  const newEntry: DiaryEntry = {
    ...entry,
    id: generateId(),
    createdAt: now,
    updatedAt: now,
  };
  
  const today = new Date().toISOString().split('T')[0];
  const lastWrite = data.streak.lastWriteDate;
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  
  let current = data.streak.current;
  let longest = data.streak.longest;
  
  if (lastWrite === today) {
    // Already wrote today, no streak change
  } else if (lastWrite === yesterday) {
    current += 1;
  } else {
    current = 1;
  }
  
  if (current > longest) longest = current;
  
  return {
    ...data,
    entries: [newEntry, ...data.entries],
    streak: { current, longest, lastWriteDate: today },
  };
}

export function updateEntry(data: AppData, id: string, updates: Partial<DiaryEntry>): AppData {
  return {
    ...data,
    entries: data.entries.map((e) =>
      e.id === id ? { ...e, ...updates, updatedAt: new Date().toISOString() } : e
    ),
  };
}

export function deleteEntry(data: AppData, id: string): AppData {
  return {
    ...data,
    entries: data.entries.filter((e) => e.id !== id),
  };
}

export function addMoodCheckIn(data: AppData, checkIn: MoodCheckIn): AppData {
  const filtered = data.moodCheckIns.filter((m) => m.date !== checkIn.date);
  return {
    ...data,
    moodCheckIns: [checkIn, ...filtered],
  };
}

export function getEntriesForDate(data: AppData, dateStr: string): DiaryEntry[] {
  return data.entries.filter((e) => e.date.startsWith(dateStr));
}

export function getFavorites(data: AppData): DiaryEntry[] {
  return data.entries.filter((e) => e.isFavorite);
}

export function getTodayMood(data: AppData): MoodCheckIn | undefined {
  const today = new Date().toISOString().split('T')[0];
  return data.moodCheckIns.find((m) => m.date === today);
}
