import { useRef, useState, type FormEvent } from 'react';
import { useLang } from '../i18n';
import { site } from '../site';
import { Segmented } from '../components/Segmented';
import './Start.css';

/** Builds a message the visitor sends from their own email. Nothing is stored or sent here. */
export function Start() {
  const { t, lang } = useLang();
  const s = t.start;
  const items = t.services.items;
  const needs = [...Object.values(items).map((i) => i.title), s.unsure];

  const [who, setWho] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [about, setAbout] = useState('');
  const [name, setName] = useState('');
  const [tried, setTried] = useState(false);
  const [copy, setCopy] = useState<'idle' | 'done' | 'failed'>('idle');
  const aboutField = useRef<HTMLTextAreaElement>(null);
  const nameField = useRef<HTMLInputElement>(null);

  const noAbout = tried && !about.trim();
  const noName = tried && !name.trim();

  const subject = name.trim() ? `${s.subject}: ${name.trim()}` : s.subject;
  const body = [
    s.greeting,
    '',
    `${s.lineWho}: ${s.whoOptions[who]}`,
    ...(picked.length ? [`${s.lineWhat}: ${picked.map((i) => needs[i]).join(lang === 'ar' ? '، ' : ', ')}`] : []),
    '',
    about.trim() || s.emptyAbout,
    '',
    name.trim(),
  ]
    .join('\n')
    .trim();

  const complete = () => {
    setTried(true);
    if (!about.trim()) aboutField.current?.focus();
    else if (!name.trim()) nameField.current?.focus();
    else return true;
    return false;
  };

  const open = (e: FormEvent) => {
    e.preventDefault();
    if (!complete()) return;
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const onCopy = async () => {
    if (!complete()) return;
    try {
      await navigator.clipboard.writeText(body);
      setCopy('done');
    } catch {
      setCopy('failed');
    }
    setTimeout(() => setCopy('idle'), 4000);
  };

  const pick = (i: number) => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i].sort()));

  return (
    <section className="start" id="start">
      <div className="wrap">
        <h2>{s.title}</h2>
        <p className="lead">{s.lead}</p>
        <form className="start-grid" onSubmit={open} noValidate>
          <div className="start-fields">
            <div className="field">
              <p className="field-label">{s.who}</p>
              <Segmented label={s.who} options={s.whoOptions} value={who} onChange={setWho} />
            </div>
            <fieldset className="field">
              <legend className="field-label">{s.what}</legend>
              <p className="soft field-hint">{s.whatHint}</p>
              <div className="chips">
                {needs.map((n, i) => (
                  <label key={n}>
                    <input type="checkbox" checked={picked.includes(i)} onChange={() => pick(i)} />
                    <span>{n}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="field">
              <label className="field-label" htmlFor="about">
                {s.about}
              </label>
              <textarea
                id="about"
                ref={aboutField}
                rows={4}
                value={about}
                placeholder={s.aboutPlaceholder}
                onChange={(e) => setAbout(e.target.value)}
                aria-invalid={noAbout}
                aria-describedby={noAbout ? 'about-error' : undefined}
              />
              {noAbout && (
                <p className="field-error" id="about-error">
                  {s.aboutError}
                </p>
              )}
            </div>
            <div className="field">
              <label className="field-label" htmlFor="name">
                {s.name}
              </label>
              <input
                id="name"
                ref={nameField}
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={noName}
                aria-describedby={noName ? 'name-error' : undefined}
              />
              {noName && (
                <p className="field-error" id="name-error">
                  {s.nameError}
                </p>
              )}
            </div>
          </div>
          <div className="letter">
            <h3>{s.preview}</h3>
            <dl>
              <div>
                <dt>{s.to}</dt>
                <dd>
                  <bdi>{site.email}</bdi>
                </dd>
              </div>
            </dl>
            <p className="letter-subject">{subject}</p>
            <p className="letter-body">
              {about.trim() ? (
                body
              ) : (
                <>
                  {body.split(s.emptyAbout)[0]}
                  <span className="soft">{s.emptyAbout}</span>
                  {body.split(s.emptyAbout)[1]}
                </>
              )}
            </p>
            <div className="letter-actions">
              <button className="btn" type="submit">
                {s.open}
              </button>
              <button className="btn btn-quiet" type="button" onClick={onCopy}>
                {copy === 'done' ? s.copied : s.copy}
              </button>
            </div>
            <p className="soft letter-note" role="status">
              {copy === 'failed' ? s.copyFailed : s.note}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
