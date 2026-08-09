import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import type { Locale } from '@/data/mockData';
import { dictionaries, type Dict } from '@/i18n/dictionaries';

interface AppState {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Dict;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  toasts: Toast[];
  toast: (message: string, type?: ToastType) => void;
  dismissToast: (id: string) => void;
  currentUser: { name: string; role: string } | null;
  setCurrentUser: (u: { name: string; role: string } | null) => void;
}

type ToastType = 'success' | 'error' | 'info';
interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [currentUser, setCurrentUser] = useState<{ name: string; role: string } | null>(null);

  useEffect(() => {
    const savedLocale = localStorage.getItem('asaka-locale') as Locale | null;
    if (savedLocale) setLocaleState(savedLocale);
    const savedTheme = localStorage.getItem('asaka-theme') as 'light' | 'dark' | null;
    if (savedTheme) setTheme(savedTheme);
    const savedFavs = localStorage.getItem('asaka-favorites');
    if (savedFavs) setFavorites(JSON.parse(savedFavs));
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('asaka-theme', theme);
  }, [theme]);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    localStorage.setItem('asaka-locale', l);
  }, []);

  const toggleTheme = useCallback(() => setTheme(prev => prev === 'light' ? 'dark' : 'light'), []);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites(prev => {
      const next = prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id];
      localStorage.setItem('asaka-favorites', JSON.stringify(next));
      return next;
    });
  }, []);

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites]);

  const dismissToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const toast = useCallback((message: string, type: ToastType = 'success') => {
    const id = Math.random().toString(36).slice(2);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => dismissToast(id), 3500);
  }, [dismissToast]);

  return (
    <AppContext.Provider value={{
      locale, setLocale, t: dictionaries[locale],
      theme, toggleTheme,
      favorites, toggleFavorite, isFavorite,
      toasts, toast, dismissToast,
      currentUser, setCurrentUser,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
