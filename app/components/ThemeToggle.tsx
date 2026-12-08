'use client';

import { useTheme } from './ThemeProvider';

export default function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'מעבר למצב בהיר' : 'מעבר למצב כהה'}
      aria-pressed={isDark}
      title={isDark ? 'מצב בהיר' : 'מצב כהה'}
      className={`glass inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-slate-600 transition-colors hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-300 dark:hover:text-amber-300 ${className}`}
    >
      <i className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'} text-base`} aria-hidden="true" />
    </button>
  );
}
