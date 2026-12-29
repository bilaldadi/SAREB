import {
  LOCKUP_VIEWBOX,
  MARK_PATHS,
  MARK_VIEWBOX,
  WORD_ARABIC,
  WORD_LATIN,
  WORD_TECHNOLOGY,
  WORD_VIEWBOX,
} from './logo-paths';

const markD = MARK_PATHS.join('');

export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox={MARK_VIEWBOX} aria-hidden="true">
      <path d={markD} fill="currentColor" />
    </svg>
  );
}

/** Mark and wordmark side by side. `full` adds the TECHNOLOGY line for larger sizes. */
export function Logo({ full = false }: { full?: boolean }) {
  return (
    <span className={full ? 'logo logo-full' : 'logo'} dir="ltr">
      <span className="logo-tile">
        <Mark />
      </span>
      <svg className="logo-word" viewBox={full ? LOCKUP_VIEWBOX : WORD_VIEWBOX} aria-hidden="true">
        <path d={WORD_ARABIC + WORD_LATIN} fill="currentColor" fillRule="evenodd" />
        {full && <path d={WORD_TECHNOLOGY} fill="none" stroke="currentColor" strokeWidth="13" />}
      </svg>
    </span>
  );
}
