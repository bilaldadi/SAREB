import { useId } from 'react';
import './Segmented.css';

interface Props {
  label: string;
  options: string[];
  value: number;
  onChange: (index: number) => void;
}

/** Native radios underneath, so arrow keys and screen readers work as expected. */
export function Segmented({ label, options, value, onChange }: Props) {
  const name = useId();
  return (
    <div
      className="segmented"
      role="radiogroup"
      aria-label={label}
      style={{ '--count': options.length, '--at': value } as React.CSSProperties}
    >
      <span className="segmented-thumb" aria-hidden="true" />
      {options.map((option, i) => (
        <label key={option}>
          <input type="radio" name={name} checked={i === value} onChange={() => onChange(i)} />
          <span>{option}</span>
        </label>
      ))}
    </div>
  );
}
