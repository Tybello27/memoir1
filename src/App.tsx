import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useAppData } from './hooks/useAppData';
import Onboarding from './components/Onboarding';
import HomePage from './components/HomePage';
import BottomNav from './components/BottomNav';
import EntryEditor from './components/EntryEditor';
import EntryDetail from './components/EntryDetail';
import CalendarPage from './components/CalendarPage';
import SearchPage from './components/SearchPage';
import ProfilePage from './components/ProfilePage';
import MoodInsights from './components/MoodInsights';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function App() {
  const {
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
  setReminderEnabled,
    setReminderTime,
  } = useAppData();

  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isIOS, setIsIOS] = useState(false);
  const [showIOSBanner, setShowIOSBanner] = useState(false);

  const isDark = data.theme === 'dark';

  // Register service worker
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // SW registration failed - silent
      });
    }
  }, []);

  // Handle PWA install prompt
  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);

    // Check iOS
    const ua = navigator.userAgent;
    const iosCheck = /iPad|iPhone|iPod/.test(ua) && !(window as any).MSStream;
    setIsIOS(iosCheck);
    if (iosCheck && !window.matchMedia('(display-mode: standalone)').matches) {
      setShowIOSBanner(true);
    }

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const result = await installPrompt.userChoice;
    if (result.outcome === 'accepted') {
      setInstallPrompt(null);
    }
  };

  const selectedEntry = selectedEntryId
    ? data.entries.find((e) => e.id === selectedEntryId)
    : undefined;

  const editingEntry = editingEntryId
    ? data.entries.find((e) => e.id === editingEntryId)
    : undefined;

  const showNav = ['home', 'calendar', 'search', 'profile'].includes(page);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark ? 'gradient-lavender-dark text-white' : 'gradient-lavender text-gray-800'
      }`}
    >
      <AnimatePresence mode="wait">
        {page === 'onboarding' && (
          <Onboarding key="onboarding" onComplete={completeOnboarding} />
        )}

        {page === 'home' && (
          <HomePage
            key="home"
            data={data}
            onNavigate={navigate}
            onCheckInMood={checkInMood}
            onToggleFavorite={toggleFavorite}
            isDark={isDark}
          />
        )}

        {page === 'new-entry' && (
          <EntryEditor
            key="new-entry"
            onSave={createEntry}
            onNavigate={navigate}
            isDark={isDark}
          />
        )}

        {page === 'edit-entry' && editingEntry && (
          <EntryEditor
            key="edit-entry"
            existingEntry={editingEntry}
            onSave={createEntry}
            onUpdate={editEntry}
            onNavigate={navigate}
            isDark={isDark}
          />
        )}

        {page === 'entry-detail' && selectedEntry && (
          <EntryDetail
            key="entry-detail"
            entry={selectedEntry}
            onNavigate={navigate}
            onToggleFavorite={toggleFavorite}
            onDelete={removeEntry}
            isDark={isDark}
          />
        )}

        {page === 'calendar' && (
          <CalendarPage
            key="calendar"
            data={data}
            onNavigate={navigate}
            isDark={isDark}
          />
        )}

        {page === 'search' && (
          <SearchPage
            key="search"
            data={data}
            onNavigate={navigate}
            onToggleFavorite={toggleFavorite}
            isDark={isDark}
          />
        )}

        {page === 'mood-insights' && (
          <MoodInsights
            key="mood-insights"
            data={data}
            onNavigate={navigate}
            isDark={isDark}
          />
        )}

        {page === 'profile' && (
          <ProfilePage
            key="profile"
            data={data}
            onNavigate={navigate}
            onToggleTheme={toggleTheme}
            onSetReminderEnabled={setReminderEnabled}
            onSetReminderTime={setReminderTime}
            isDark={isDark}
            installPrompt={installPrompt}
            onInstall={handleInstall}
            isIOS={isIOS}
            showIOSBanner={showIOSBanner}
            onDismissIOSBanner={() => setShowIOSBanner(false)}
          />
        )}
      </AnimatePresence>

      {showNav && (
        <BottomNav
          currentPage={page}
          onNavigate={navigate}
          isDark={isDark}
        />
      )}
    </div>
  );
}
