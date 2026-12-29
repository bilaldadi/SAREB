import { useLang } from '../i18n';
import './Mocks.css';

/** An internal-system screen, drawn in HTML so it stays sharp and follows the language. */
export function WindowMock() {
  const { t } = useLang();
  const m = t.audience.windowMock;
  return (
    <div className="mock-window" aria-hidden="true">
      <aside>
        <strong>{m.app}</strong>
        <ul>
          {m.nav.map((n, i) => (
            <li key={n} className={i === 0 ? 'on' : undefined}>
              {n}
            </li>
          ))}
        </ul>
      </aside>
      <div className="mock-main">
        <header>
          <strong>{m.title}</strong>
          <span className="mock-action">{m.action}</span>
        </header>
        <div className="mock-table">
          <div className="mock-row mock-head">
            {m.cols.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
          {m.rows.map((r, i) => (
            <div className="mock-row" key={r[0]}>
              <span>{r[0]}</span>
              <span>{r[1]}</span>
              <span className="num">{r[2]}</span>
              <span className={`state state-${m.states[i]}`}>{r[3]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const BAGS = [
  ['#c9693f', '#f4d9c4'],
  ['#2d5a62', '#cfe3e2'],
  ['#6d3247', '#ecd3da'],
];

export function PhoneMock() {
  const { t } = useLang();
  const m = t.audience.phoneMock;
  return (
    <div className="mock-phone" aria-hidden="true">
      <div className="mock-screen">
        <div className="mock-status">
          <span>9:41</span>
          <i />
        </div>
        <strong>{m.title}</strong>
        <small>{m.subtitle}</small>
        <ul>
          {m.items.map(([name, note, price], i) => (
            <li key={name}>
              <svg viewBox="0 0 56 68">
                <path d="M9 6h38l4 58a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill={BAGS[i][0]} />
                <path d="M9 6h38l.6 9H8.400z" fill="#000" opacity=".18" />
                <rect x="14" y="26" width="28" height="26" rx="2" fill={BAGS[i][1]} />
                <circle cx="28" cy="37" r="5" fill={BAGS[i][0]} />
              </svg>
              <span>
                <b>{name}</b>
                <small>{note}</small>
              </span>
              <span className="num">{price}</span>
            </li>
          ))}
        </ul>
        <div className="mock-cart">
          <span>{m.cart}</span>
          <span className="num">{m.total}</span>
        </div>
      </div>
    </div>
  );
}
