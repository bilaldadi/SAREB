import { Link } from 'react-router';
import { useLang } from '../i18n';
import './Closing.css';

export function Closing() {
  const { t, to } = useLang();
  return (
    <section className="closing">
      <div className="wrap">
        <h2>{t.closing.title}</h2>
        <div>
          <p className="lead">{t.closing.body}</p>
          <Link className="btn" to={`${to('/services')}#start`}>
            {t.closing.start}
          </Link>
        </div>
      </div>
    </section>
  );
}
