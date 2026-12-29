import { useState } from 'react';
import { useLang } from '../i18n';
import { Segmented } from '../components/Segmented';
import { PhoneMock, WindowMock } from '../components/Mocks';
import './Audience.css';

export function Audience() {
  const { t } = useLang();
  const a = t.audience;
  const [who, setWho] = useState(0);
  const groups = [a.companies, a.individuals];

  return (
    <section className="audience">
      <div className="wrap">
        <div className="audience-head">
          <h2>{a.title}</h2>
          <Segmented label={a.switchLabel} options={groups.map((g) => g.tab)} value={who} onChange={setWho} />
        </div>
        <div className="audience-panels">
          {groups.map((g, i) => (
            <div key={g.tab} className={i === who ? 'audience-panel is-on' : 'audience-panel'} inert={i !== who}>
              <div className="audience-copy">
                <h3>{g.title}</h3>
                <p className="soft">{g.body}</p>
                <ul>
                  {g.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              <div className="audience-art">{i === 0 ? <WindowMock /> : <PhoneMock />}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
