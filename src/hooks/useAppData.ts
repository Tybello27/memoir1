import { useState, useEffect, useCallback } from 'react';
import { AppData, DiaryEntry, Mood, MoodCheckIn, Page } from '../types';
import { loadData, saveData, addEntry, updateEntry, deleteEntry, addMoodCheckIn } from '../store';

export function useAppData() {
  const [data, setData] = useState<AppData>(loadData);
  const [page, setPage] = useState<Page>(() => {
    const d = loadData();
    return d.onboardingComplete ? 'home' : 'onboarding';
  });
  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(null);
  const [editingEntryId, setEditingEntryId] = useState<string | null>(null);

  useEffect(() => {
    saveData(data);
  }, [data]);

  useEffect(() => {
    const root = document.documentElement;
    if (data.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [data.theme]);

  const completeOnboarding = useCallback(() => {
    setData((d) => ({ ...d, onboardingComplete: true }));
    setPage('home');
  }, []);

  const toggleTheme = useCallback(() => {
    setData((d) => ({ ...d, theme: d.theme === 'light' ? 'dark' : 'light' }));
  }, []);

  const createEntry = useCallback((entry: Omit<DiaryEntry, 'id' | 'createdAt' | 'updatedAt'>) => {
    setData((d) => addEntry(d, entry));
    setPage('home');
  }, []);

  const editEntry = useCallback((id: string, updates: Partial<DiaryEntry>) => {
    setData((d) => updateEntry(d, id, updates));
    setPage('home');
  }, []);

  const removeEntry = useCallback((id: string) => {
    setData((d) => deleteEntry(d, id));
    setPage('home');
    setSelectedEntryId(null);
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setData((d) => {
      const entry = d.entries.find((e) => e.id === id);
      if (!entry) return d;
      return updateEntry(d, id, { isFavorite: !entry.isFavorite });
    });
  }, []);

  const checkInMood = useCallback((mood: Mood, note?: string) => {
    const today = new Date().toISOString().split('T')[0];
    const checkIn: MoodCheckIn = { date: today, mood, note };
    setData((d) => addMoodCheckIn(d, checkIn));
  }, []);

  const navigate = useCallback((p: Page, entryId?: string) => {
    setPage(p);
    if (entryId) {
      if (p === 'entry-detail') setSelectedEntryId(entryId);
      if (p === 'edit-entry') setEditingEntryId(entryId);
    }
  }, []);

  const setReminderEnabled = useCallback((enabled: boolean) => {
    setData((d) => ({ ...d, reminderEnabled: enabled }));
  }, []);

  const setReminderTime = useCallback((time: string) => {
    setData((d) => ({ ...d, reminderTime: time }));
  }, []);

  return {
    data,
    page,
    selectedEntryId,
    editingEntryId,
    completeOnboarding,
    toggleTheme,
    createEntry,
    editEntry,
    removeEntry,
    toggleFavorite,
    checkInMood,
    navigate,
    setPage,
    setReminderEnabled,
    setReminderTime,
  };
}
