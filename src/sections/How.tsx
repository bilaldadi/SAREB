import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useLang } from '../i18n';
import { useCalm } from '../hooks';
import './How.css';

/** Degrees along the arc for each stage, lined up with the four tabs below it. */
const ANGLES = [-19.9, -6.5, 6.5, 19.9];
const HALF_ARC = 24.8;
const ARC = { ltr: 'M39.3 129A1100 1100 0 0 1 960.7 129', rtl: 'M960.7 129A1100 1100 0 0 0 39.3 129' };

const clamp = (v: number, low: number, high: number) => Math.min(high, Math.max(low, v));

/**
 * The project as one day. The section stays in place while the page scrolls: the sun rises
 * at the first stage, crosses the arc and sets after the last.
 *
 * If the content is taller than the window, or the visitor prefers less motion, nothing is
 * pinned and the stages work as ordinary tabs.
 */
export function How() {
  const { t, dir } = useLang();
  const h = t.how;
  const calm = useCalm();
  const [at, setAt] = useState(0);
  const [fits, setFits] = useState(true);
  const pinned = fits && !calm;

  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const probe = useRef<HTMLSpanElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const side = dir === 'rtl' ? -1 : 1;

  const placeSun = useCallback(
    (angle: number) => {
      const style = section.current!.style;
      style.setProperty('--sun-angle', `${angle * side}deg`);
      style.setProperty('--sun-left', String(100 - ((angle + HALF_ARC) / (2 * HALF_ARC)) * 100));
    },
    [side],
  );

  // The probe is as tall as the smallest visible window, so a phone's collapsing address bar
  // can't switch the pinning on and off in the middle of a scroll.
  useLayoutEffect(() => {
    const measure = () => {
      const nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'));
      setFits(content.current!.offsetHeight + nav + 24 <= probe.current!.offsetHeight);
    };
    measure();
    const sized = new ResizeObserver(measure);
    sized.observe(content.current!);
    sized.observe(probe.current!);
    return () => sized.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (!pinned) placeSun(ANGLES[at]);
  }, [pinned, at, placeSun]);

  useEffect(() => {
    if (!pinned) return;
    const update = () => {
      const el = section.current!;
      const p = clamp(-el.getBoundingClientRect().top / (el.offsetHeight - pin.current!.offsetHeight), 0, 1);
      setAt(Math.min(3, Math.floor(p * 4)));
      // Halfway through a stage, the sun stands right above its name.
      placeSun(clamp((p - 0.5) * 4 * (ANGLES[3] - ANGLES[2]), -HALF_ARC, HALF_ARC));
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => {
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, [pinned, placeSun]);

  const go = (i: number) => {
    if (!pinned) return setAt(i);
    const el = section.current!;
    const top = el.getBoundingClientRect().top + scrollY;
    const travel = el.offsetHeight - pin.current!.offsetHeight;
    scrollTo({ top: top + (travel * (i + 0.5)) / 4, behavior: 'smooth' });
  };

  const onKey = (e: KeyboardEvent) => {
    const from = tabs.current.indexOf(document.activeElement as HTMLButtonElement);
    const step = e.key === 'ArrowRight' ? side : e.key === 'ArrowLeft' ? -side : 0;
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? 3 : step ? (from + step + 4) % 4 : null;
    if (next === null) return;
    e.preventDefault();
    tabs.current[next]?.focus({ preventScroll: true });
    go(next);
  };

  return (
    <section ref={section} className={pinned ? 'how is-pinned' : 'how'} id="how">
      <span ref={probe} className="how-probe" aria-hidden="true" />
      <div className="how-pin" ref={pin}>
        <div className="wrap" ref={content}>
          <h2>
            {h.title} <span className="soft second-line">{h.titleRest}</span>
          </h2>
          <svg className="how-arc" viewBox="0 0 1000 134" aria-hidden="true">
            <path className="arc" d={ARC[dir]} />
            <path className="arc-done" d={ARC[dir]} pathLength={100} strokeDasharray={100} />
            <g className="sun">
              <circle cx="500" cy="28" r="17" />
            </g>
          </svg>
          <div className="how-tabs" role="tablist" aria-label={h.tabsLabel} onKeyDown={onKey}>
            {h.stages.map((s, i) => (
              <button
                key={s.tab}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${i}`}
                aria-controls={`${id}-panel-${i}`}
                aria-selected={i === at}
                tabIndex={i === at ? 0 : -1}
                onClick={() => go(i)}
              >
                {s.tab}
              </button>
            ))}
          </div>
          <div className="how-panels">
            {h.stages.map((s, i) => (
              <div
                key={s.tab}
                role="tabpanel"
                id={`${id}-panel-${i}`}
                aria-labelledby={`${id}-tab-${i}`}
                className={i === at ? 'is-on' : undefined}
                inert={i !== at}
              >
                <h3>{s.title}</h3>
                <div>
                  <p>{s.body}</p>
                  <p className="how-out">
                    <span className="soft">{h.outcome}</span> {s.outcome}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
