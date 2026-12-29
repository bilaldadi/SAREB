import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { useLang } from '../i18n';
import { useTheme } from '../theme';
import { useCalm } from '../hooks';
import { Mark } from '../components/Logo';
import './Hero.css';

const MarkStage = lazy(() => import('../stage/MarkStage'));

const ramp = (v: number, from: number, to: number) => Math.min(1, Math.max(0, (v - from) / (to - from)));

export function Hero() {
  const { t, to, dir } = useLang();
  const { theme } = useTheme();
  const calm = useCalm();
  const section = useRef<HTMLElement>(null);
  const first = useRef<HTMLDivElement>(null);
  const second = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [stage, setStage] = useState<'loading' | 'ready' | 'flat'>('loading');
  const onReady = useCallback(() => setStage('ready'), []);
  const onFail = useCallback(() => setStage('flat'), []);

  useEffect(() => {
    const el = section.current!;
    const a = first.current!;
    const b = second.current!;
    const show = (node: HTMLElement, alpha: number, shift: number) => {
      node.style.opacity = String(alpha);
      node.style.transform = `translate3d(0, ${shift}px, 0)`;
      node.inert = alpha < 0.35;
    };
    if (calm) {
      progress.current = 0.62;
      [a, b].forEach((n) => {
        n.style.opacity = n.style.transform = '';
        n.inert = false;
      });
      return;
    }
    const update = () => {
      const p = ramp(-el.getBoundingClientRect().top, 0, el.offsetHeight - innerHeight);
      progress.current = p;
      show(a, 1 - ramp(p, 0.06, 0.26), -70 * ramp(p, 0, 0.3));
      const enter = ramp(p, 0.46, 0.66);
      show(b, enter, 46 * (1 - enter));
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => {
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, [calm]);

  return (
    <section ref={section} className={calm ? 'hero is-calm' : 'hero'}>
      <div className="hero-pin">
        <div className={`hero-stage is-${stage}`}>
          {stage === 'flat' ? (
            <Mark className="hero-flat" />
          ) : (
            <Suspense fallback={null}>
              <MarkStage progress={progress} theme={theme} dir={dir} calm={calm} onReady={onReady} onFail={onFail} />
            </Suspense>
          )}
        </div>
        <div className="hero-copy wrap" ref={first}>
          <h1>{t.hero.title}</h1>
          <p className="lead">{t.hero.lead}</p>
          <div className="hero-actions">
            <Link className="btn" to={`${to('/services')}#start`}>
              {t.hero.start}
            </Link>
            <Link className="link" to={to('/services')}>
              {t.hero.services}
            </Link>
          </div>
        </div>
        <div className="hero-copy hero-name wrap" ref={second}>
          <h2>{t.hero.nameTitle}</h2>
          <p className="lead">{t.hero.nameBody}</p>
        </div>
      </div>
    </section>
  );
}
