import { useEffect, useState, type ReactNode } from 'react';
import { useLang, usePageMeta } from '../i18n';
import { Approvals, Payload, ReleaseLog, Screens } from '../components/ServiceArt';
import { Start } from '../sections/Start';
import './Services.css';

const ORDER = ['apps', 'internal', 'fintech', 'integration', 'cloud'] as const;

/** Highlights the section currently under the sub-navigation. */
function useCurrentSection(ids: readonly string[]) {
  const [current, setCurrent] = useState<string | null>(null);
  useEffect(() => {
    const update = () => {
      let found: string | null = null;
      for (const id of ids) {
        const r = document.getElementById(id)?.getBoundingClientRect();
        if (r && r.top < innerHeight * 0.4 && r.bottom > innerHeight * 0.2) found = id;
      }
      setCurrent(found);
    };
    update();
    addEventListener('scroll', update, { passive: true });
    return () => removeEventListener('scroll', update);
  }, [ids]);
  return current;
}

export function Services() {
  const { t } = useLang();
  const s = t.services;
  usePageMeta(t.meta.services);
  const current = useCurrentSection(ORDER);
  const cards = t.gallery.cards;
  const art: Partial<Record<(typeof ORDER)[number], ReactNode>> = {
    apps: <Screens />,
    internal: <Approvals steps={cards.internal.steps} />,
    integration: <Payload />,
    cloud: <ReleaseLog log={cards.cloud.log} />,
  };

  return (
    <>
      <header className="services-head wrap">
        <h1>
          {s.title} <span className="soft second-line">{s.titleRest}</span>
        </h1>
        <p className="lead">{s.lead}</p>
      </header>

      <nav className="subnav" aria-label={s.subnavLabel}>
        <ul className="wrap">
          {ORDER.map((id) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={current === id ? 'true' : undefined}>
                {s.items[id].short}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="services-list">
        {ORDER.map((id) => {
          const item = s.items[id];
          return (
            <section key={id} id={id} className={id === 'fintech' ? 'service service-deep' : 'service'}>
              <div className="wrap service-grid">
                <div className="service-lead">
                  <h2>{item.title}</h2>
                  {art[id] && <div className={`service-art service-art-${id}`}>{art[id]}</div>}
                </div>
                <div className="service-copy">
                  <p className="service-body">{item.body}</p>
                  {'receive' in item && (
                    <>
                      <h3>{s.receive}</h3>
                      <ul className="service-receive">
                        {item.receive.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  <h3>{s.fits}</h3>
                  <p>{item.fits}</p>
                </div>
                {'capabilities' in item && (
                  <dl className="service-capabilities">
                    {item.capabilities.map(([name, about]) => (
                      <div key={name}>
                        <dt>{name}</dt>
                        <dd>{about}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <section className="engage">
        <div className="wrap">
          <h2>{t.engage.title}</h2>
          <div className="engage-scroll" tabIndex={0} role="region" aria-label={t.engage.title}>
            <table>
              <thead>
                <tr>
                  <td>
                    <span className="sr">{t.engage.rowsLabel}</span>
                  </td>
                  {t.engage.options.map((o) => (
                    <th key={o} scope="col">
                      {o}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.engage.rows.map(([label, ...cells]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    {cells.map((c, i) => (
                      <td key={c} data-option={t.engage.options[i]}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="faq">
        <div className="wrap faq-grid">
          <h2>{t.faq.title}</h2>
          <div>
            {t.faq.items.map(([q, a]) => (
              <details key={q} name="faq">
                <summary>
                  {q}
                  <span className="plus" aria-hidden="true" />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Start />
    </>
  );
}
