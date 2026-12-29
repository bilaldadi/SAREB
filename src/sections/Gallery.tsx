import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { useLang } from '../i18n';
import { Approvals, Construction, Payload, ReleaseLog, Screens } from '../components/ServiceArt';
import './Gallery.css';

export function Gallery() {
  const { t, to, dir } = useLang();
  const g = t.gallery;
  const track = useRef<HTMLUListElement>(null);
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current!;
    const update = () => {
      const at = Math.abs(el.scrollLeft);
      setEnds({ start: at < 8, end: at > el.scrollWidth - el.clientWidth - 8 });
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    const sized = new ResizeObserver(update);
    sized.observe(el);
    return () => {
      el.removeEventListener('scroll', update);
      sized.disconnect();
    };
  }, []);

  const move = (step: 1 | -1) => {
    const el = track.current!;
    const card = el.firstElementChild!.getBoundingClientRect().width + 20;
    el.scrollBy({ left: card * step * (dir === 'rtl' ? -1 : 1), behavior: 'smooth' });
  };

  const c = g.cards;
  const cards = [
    { ...c.apps, key: 'apps', art: <Screens /> },
    { ...c.internal, key: 'internal', art: <Approvals steps={c.internal.steps} /> },
    { ...c.integration, key: 'integration', art: <Payload /> },
    { ...c.cloud, key: 'cloud', art: <ReleaseLog log={c.cloud.log} /> },
    { ...c.design, key: 'design', art: <Construction /> },
  ];

  return (
    <section className="gallery">
      <div className="wrap gallery-head">
        <h2>{g.title}</h2>
        <Link className="link" to={to('/services')}>
          {g.all}
        </Link>
      </div>
      <ul className="gallery-track" ref={track} tabIndex={0} aria-label={g.title}>
        {cards.map((card) => (
          <li key={card.key} className={`gallery-card card-${card.key}`}>
            <h3>{card.title}</h3>
            <p>{card.body}</p>
            <div className="gallery-art">{card.art}</div>
          </li>
        ))}
      </ul>
      <div className="wrap gallery-nav">
        {([-1, 1] as const).map((step) => (
          <button
            key={step}
            type="button"
            aria-label={step < 0 ? g.prev : g.next}
            disabled={step < 0 ? ends.start : ends.end}
            onClick={() => move(step)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={step < 0 ? 'M14.500 6 8.500 12l6 6' : 'm9.500 6 6 6-6 6'} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        ))}
      </div>
    </section>
  );
}
