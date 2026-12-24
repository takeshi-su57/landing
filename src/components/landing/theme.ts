import { useCallback, useEffect, useState } from 'react';

/* Light (ice), dark (ice at night) or same as device, as in the app. The
   choice is kept in this browser; index.html applies it before the first
   paint. */
export type ThemeChoice = 'system' | 'light' | 'dark';

const STORAGE_KEY = 'theme';
const THEME_COLOR = { light: '#F3F9F6', dark: '#0B120E' };
const order: ThemeChoice[] = ['system', 'light', 'dark'];

export const themeLabels: Record<ThemeChoice, string> = {
  system: 'Same as device',
  light: 'Light',
  dark: 'Dark',
};

export const nextTheme = (choice: ThemeChoice) => order[(order.indexOf(choice) + 1) % order.length];

const deviceQuery = () =>
  typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-color-scheme: dark)') : null;

function readChoice(): ThemeChoice {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : 'system';
  } catch {
    return 'system';
  }
}

function apply(choice: ThemeChoice) {
  const dark = choice === 'dark' || (choice === 'system' && Boolean(deviceQuery()?.matches));
  document.documentElement.classList.toggle('dark', dark);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', dark ? THEME_COLOR.dark : THEME_COLOR.light);
}

export function useTheme() {
  const [choice, setChoice] = useState<ThemeChoice>(readChoice);

  useEffect(() => {
    apply(choice);
    if (choice !== 'system') return;
    const query = deviceQuery();
    const onChange = () => apply('system');
    query?.addEventListener('change', onChange);
    return () => query?.removeEventListener('change', onChange);
  }, [choice]);

  const choose = useCallback((next: ThemeChoice) => {
    try {
      if (next === 'system') window.localStorage.removeItem(STORAGE_KEY);
      else window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage is off: the choice lasts for this visit.
    }
    setChoice(next);
  }, []);

  return [choice, choose] as const;
}
