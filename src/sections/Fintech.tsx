import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { useLang } from '../i18n';
import { useMedia } from '../hooks';
import './Fintech.css';

/** Must match the media query in Fintech.css: here the receipt isn't pinned, so it shows the finished payment. */
const UNPINNED = '(max-width: 734px), (max-width: 1000px) and (max-height: 900px)';
const AMOUNTS = ['−250.00', '+246.25', '+3.75'];

function Payment({ step }: { step: number }) {
  const { t } = useLang();
  const p = t.fintech.panel;
  const on = (n: number) => (step >= n ? 'pay-part is-on' : 'pay-part');
  return (
    <div className="pay" role="img" aria-label={p.label}>
      <div className="pay-top">
        <span>{p.title}</span>
        <span className="pay-state" key={step}>
          {p.states[step]}
        </span>
      </div>
      <p className="pay-amount num">250.00</p>
      <div className={on(0)}>
        <div className="pay-line">
          <span>{p.key}</span>
          <code dir="ltr">pay_7f3a91c2</code>
        </div>
      </div>
      <div className={on(1)}>
        <ul className="pay-checks">
          {p.checks.map((c) => (
            <li key={c}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="m3 8.500 3.300 3.300L13 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {c}
            </li>
          ))}
        </ul>
      </div>
      <div className={on(2)}>
        <div className="pay-ledger">
          {p.entries.map((e, i) => (
            <div className="pay-line" key={e}>
              <span>{e}</span>
              <span className="num">{AMOUNTS[i]}</span>
            </div>
          ))}
          <div className="pay-line pay-sum">
            <span>{p.sum}</span>
            <span className="num">0.00</span>
          </div>
        </div>
      </div>
      <div className={on(3)}>
        <p className="pay-matched">{p.matched}</p>
      </div>
    </div>
  );
}

export function Fintech() {
  const { t, to } = useLang();
  const f = t.fintech;
  const steps = useRef<HTMLOListElement>(null);
  const [step, setStep] = useState(0);
  const unpinned = useMedia(UNPINNED);

  // The step whose middle is closest to the middle of the window is the current one.
  useEffect(() => {
    const items = [...steps.current!.children];
    const update = () => {
      const mid = innerHeight * 0.55;
      let best = 0;
      let gap = Infinity;
      items.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const d = Math.abs((r.top + r.bottom) / 2 - mid);
        if (d < gap) [gap, best] = [d, i];
      });
      setStep(best);
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => {
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, []);

  return (
    <section className="fintech" id="fintech">
      <div className="wrap">
        <div className="fintech-head">
          <h2>{f.title}</h2>
          <p className="lead">{f.lead}</p>
        </div>
        <div className="fintech-body">
          <ol className="fintech-steps" ref={steps}>
            {f.steps.map((s, i) => (
              <li key={s.title} className={i === step ? 'is-on' : undefined}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="fintech-pin">
            <Payment step={unpinned ? 3 : step} />
          </div>
        </div>
        <Link className="link" to={`${to('/services')}#fintech`}>
          {f.more}
        </Link>
      </div>
    </section>
  );
}
