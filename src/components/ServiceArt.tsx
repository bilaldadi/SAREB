import { MARK_PATHS, MARK_VIEWBOX } from './logo-paths';
import './ServiceArt.css';

export function Screens() {
  const block = (x: number, y: number, w: number, h: number, r = 3, strong = false) => (
    <rect key={`${x}-${y}-${w}`} x={x} y={y} width={w} height={h} rx={r} className={strong ? 'solid' : 'soft-fill'} />
  );
  return (
    <svg className="art-screens" viewBox="0 0 420 330" aria-hidden="true">
      <g>
        <rect className="sheet" x="8" y="10" width="404" height="262" rx="12" />
        {block(30, 34, 74, 11)}
        {block(292, 34, 34, 11)}
        {block(336, 34, 54, 11, 6, true)}
        {block(30, 72, 190, 26)}
        {block(30, 108, 148, 11)}
        {block(236, 72, 154, 112, 8)}
      </g>
      <g>
        <rect className="sheet" x="40" y="126" width="176" height="230" rx="12" />
        {block(56, 144, 52, 9)}
        {block(56, 170, 144, 74, 7)}
        {block(56, 256, 110, 16)}
        {block(56, 282, 84, 9)}
        {block(56, 304, 60, 18, 9, true)}
      </g>
      <g>
        <rect className="sheet" x="252" y="150" width="102" height="206" rx="17" />
        {block(264, 172, 34, 8)}
        {block(264, 192, 78, 60, 6)}
        {block(264, 264, 66, 12)}
        {block(264, 284, 46, 8)}
        {block(264, 304, 78, 18, 9, true)}
      </g>
    </svg>
  );
}

export function Approvals({ steps }: { steps: string[][] }) {
  return (
    <ol className="art-approvals">
      {steps.map(([who, when]) => (
        <li key={who}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="12" fill="currentColor" />
            <path d="m7 12.400 3.400 3.400L17 9" fill="none" stroke="var(--card)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>
            <b>{who}</b>
            <small>{when}</small>
          </span>
        </li>
      ))}
    </ol>
  );
}

export function Payload() {
  return (
    <pre className="art-code" dir="ltr" aria-hidden="true">
      <code>
        <b>POST</b> /orders{'\n\n'}
        {'{\n'}
        {'  "order": '}
        <i>"A-2071"</i>
        {',\n  "source": '}
        <i>"store"</i>
        {',\n  "notify": [\n    '}
        <i>"accounting"</i>
        {',\n    '}
        <i>"warehouse"</i>
        {',\n    '}
        <i>"courier"</i>
        {'\n  ]\n}\n\n'}
        <b>201</b> Created
      </code>
    </pre>
  );
}

export function ReleaseLog({ log }: { log: string[][] }) {
  return (
    <ul className="art-log">
      {log.map(([step, value], i) => (
        <li key={step} className={i === log.length - 1 ? 'live' : undefined}>
          <span>{step}</span>
          <span>{value}</span>
        </li>
      ))}
    </ul>
  );
}

/** The logo's own curves with their anchor points and handles showing. */
export function Construction() {
  const anchors: [number, number][] = [];
  const handles: [number, number, number, number][] = [];
  for (const d of MARK_PATHS.slice(1)) {
    let at: [number, number] = [0, 0];
    for (const [, cmd, args] of d.matchAll(/([MCL])([^MCLZ]+)/g)) {
      const n = args.trim().split(/[\s,]+/).map(Number);
      if (cmd === 'C') {
        handles.push([at[0], at[1], n[0], n[1]], [n[4], n[5], n[2], n[3]]);
        at = [n[4], n[5]];
      } else at = [n[0], n[1]];
      anchors.push(at);
    }
  }
  return (
    <svg className="art-construction" viewBox={MARK_VIEWBOX} aria-hidden="true">
      <path d={MARK_PATHS.join('')} className="outline" />
      {handles.map((h, i) => (
        <g key={i}>
          <line x1={h[0]} y1={h[1]} x2={h[2]} y2={h[3]} />
          <circle cx={h[2]} cy={h[3]} r="1.7" />
        </g>
      ))}
      {anchors.map(([x, y], i) => (
        <rect key={i} x={x - 2.100} y={y - 2.100} width="4.200" height="4.200" />
      ))}
    </svg>
  );
}
