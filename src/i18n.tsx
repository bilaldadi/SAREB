import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router';
import { ar } from './content/ar';
import { en } from './content/en';

export type Lang = 'ar' | 'en';
export type Content = typeof ar;

interface LangValue {
  lang: Lang;
  dir: 'rtl' | 'ltr';
  t: Content;
  /** Builds a path in the current language: Arabic lives at the root, English under /en. */
  to: (path: string) => string;
  /** The current page in the other language. */
  otherHref: string;
}

const LangContext = createContext<LangValue | null>(null);

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const { pathname } = useLocation();
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const bare = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  const inLang = (l: Lang, path: string) => (l === 'ar' ? path : `/en${path === '/' ? '' : path}`);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  return (
    <LangContext.Provider
      value={{
        lang,
        dir,
        t: lang === 'ar' ? ar : en,
        to: (path) => inLang(lang, path),
        otherHref: inLang(lang === 'ar' ? 'en' : 'ar', bare),
      }}
    >
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const value = useContext(LangContext);
  if (!value) throw new Error('useLang must be used inside LangProvider');
  return value;
}

/** Title and description per page and language. */
export function usePageMeta(meta: { title: string; description: string }) {
  useEffect(() => {
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  }, [meta.title, meta.description]);
}
