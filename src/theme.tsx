import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';

export type Theme = 'light' | 'dark';
const KEY = 'sareb-theme';
const PAGE = { light: '#ffffff', dark: '#0e1c0f' };

const ThemeContext = createContext<{ theme: Theme; toggle: (origin?: HTMLElement) => void } | null>(null);

const stored = (): Theme | null => {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'light' || v === 'dark' ? v : null;
  } catch {
    return null;
  }
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme as Theme) ?? 'light');

  const apply = useCallback((next: Theme) => {
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', PAGE[next]);
    setTheme(next);
  }, []);

  useEffect(() => apply(theme), []); // eslint-disable-line react-hooks/exhaustive-deps

  // Follow the system until the visitor makes a choice of their own.
  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => !stored() && apply(mq.matches ? 'dark' : 'light');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [apply]);

  const toggle = useCallback(
    (origin?: HTMLElement) => {
      const next: Theme = theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(KEY, next);
      } catch {
        /* private mode: the choice simply lasts for this visit */
      }
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!origin || calm || !document.startViewTransition) return apply(next);

      // The new theme opens outward from the button, like light entering a room.
      const r = origin.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const root = document.documentElement;
      root.classList.add('theme-shift');
      const vt = document.startViewTransition(() => flushSync(() => apply(next)));
      vt.ready
        .then(() =>
          root.animate(
            { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
            { duration: 650, easing: 'cubic-bezier(.4,0,.1,1)', pseudoElement: '::view-transition-new(root)' },
          ),
        )
        .catch(() => {});
      vt.finished.finally(() => root.classList.remove('theme-shift'));
    },
    [theme, apply],
  );

  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useTheme must be used inside ThemeProvider');
  return value;
}
