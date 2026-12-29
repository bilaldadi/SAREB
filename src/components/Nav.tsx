import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { useLang } from '../i18n';
import { useTheme } from '../theme';
import { Logo } from './Logo';
import './Nav.css';

function ThemeToggle() {
  const { t } = useLang();
  const { theme, toggle } = useTheme();
  return (
    <button
      type="button"
      className="nav-icon"
      aria-label={theme === 'dark' ? t.nav.toLight : t.nav.toDark}
      onClick={(e) => toggle(e.currentTarget)}
    >
      <svg className="sun-moon" viewBox="0 0 24 24" aria-hidden="true">
        <mask id="moon-bite">
          <rect width="24" height="24" fill="#fff" />
          <circle className="bite" cx="16.5" cy="8.5" r="6.4" fill="#000" />
        </mask>
        <circle className="disc" cx="12" cy="12" r="7.6" fill="currentColor" mask="url(#moon-bite)" />
        <g className="rays" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
          {Array.from({ length: 8 }, (_, i) => (
            <line key={i} x1="12" y1="2.2" x2="12" y2="4.2" transform={`rotate(${i * 45} 12 12)`} />
          ))}
        </g>
      </svg>
    </button>
  );
}

export function Nav() {
  const { t, to, otherHref, lang } = useLang();
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname, hash]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      menuButton.current?.focus();
    };
    const wide = matchMedia('(min-width: 835px)');
    const onWide = () => wide.matches && setOpen(false);
    document.documentElement.classList.add('menu-open');
    addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      document.documentElement.classList.remove('menu-open');
      removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  const links = [
    { href: to('/services'), label: t.nav.services, current: pathname === to('/services') },
    { href: `${to('/')}#fintech`, label: t.nav.fintech, current: false },
    { href: `${to('/')}#how`, label: t.nav.how, current: false },
  ];
  const list = links.map((l) => (
    <li key={l.href}>
      <Link to={l.href} aria-current={l.current ? 'page' : undefined} onClick={() => setOpen(false)}>
        {l.label}
      </Link>
    </li>
  ));
  const other = lang === 'ar' ? 'en' : 'ar';

  return (
    <header className={open ? 'nav is-open' : 'nav'}>
      <nav className="nav-bar wrap" aria-label={t.nav.label}>
        <Link className="nav-logo" to={to('/')} aria-label={t.nav.home}>
          <Logo />
        </Link>
        <ul className="nav-links">{list}</ul>
        <div className="nav-tools">
          <Link className="nav-lang" to={otherHref} lang={other} hrefLang={other}>
            {t.nav.otherLang}
          </Link>
          <ThemeToggle />
          <Link className="btn btn-small nav-start" to={`${to('/services')}#start`}>
            {t.nav.start}
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="nav-icon nav-menu"
            aria-expanded={open}
            aria-controls="nav-sheet"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="bars" />
          </button>
        </div>
      </nav>
      <div className="nav-sheet" id="nav-sheet" inert={!open}>
        <ul className="wrap">
          {list}
          <li>
            <Link to={`${to('/services')}#start`} onClick={() => setOpen(false)}>
              {t.nav.start}
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
