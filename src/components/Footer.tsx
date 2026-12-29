import { Link } from 'react-router';
import { useLang } from '../i18n';
import { site } from '../site';
import { Logo } from './Logo';
import './Footer.css';

export function Footer() {
  const { t, to, otherHref, lang } = useLang();
  const other = lang === 'ar' ? 'en' : 'ar';
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Logo full />
          <p>{t.footer.line}</p>
        </div>
        <div>
          <h2>{t.footer.pages}</h2>
          <ul>
            <li>
              <Link to={to('/services')}>{t.nav.services}</Link>
            </li>
            <li>
              <Link to={`${to('/')}#fintech`}>{t.nav.fintech}</Link>
            </li>
            <li>
              <Link to={`${to('/')}#how`}>{t.nav.how}</Link>
            </li>
            <li>
              <Link to={otherHref} lang={other} hrefLang={other}>
                {t.nav.otherLang}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2>{t.footer.contact}</h2>
          <ul>
            <li>
              <Link to={`${to('/services')}#start`}>{t.nav.start}</Link>
            </li>
            <li>
              <a href={`mailto:${site.email}`} dir="ltr">
                {site.email}
              </a>
            </li>
            {site.phone && (
              <li>
                <a href={`tel:${site.phone.replace(/\s/g, '')}`} dir="ltr">
                  {site.phone}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <p className="wrap footer-legal">
        © {new Date().getFullYear()} {t.footer.rights}
      </p>
    </footer>
  );
}
