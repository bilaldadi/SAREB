import { useEffect } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router';
import { LangProvider, useLang, type Lang } from './i18n';
import { Nav } from './components/Nav';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Services } from './pages/Services';

/** Go to the #section if there is one, otherwise start each page at the top. */
function useScrollOnNavigate() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    const id = decodeURIComponent(hash.slice(1));
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);
}

function Shell() {
  const { t } = useLang();
  useScrollOnNavigate();
  return (
    <>
      <a className="skip" href="#main">
        {t.nav.skip}
      </a>
      <Nav />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

const shell = (lang: Lang) => (
  <LangProvider lang={lang}>
    <Shell />
  </LangProvider>
);

export function App() {
  return (
    <Routes>
      <Route path="/en" element={shell('en')}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="*" element={<Navigate to="/en" replace />} />
      </Route>
      <Route path="/" element={shell('ar')}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
