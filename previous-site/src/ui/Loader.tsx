import { useEffect, useState } from 'react';
import { meta, person } from '../content';

export function Loader({ active }: { active: boolean }) {
  const [visible, setVisible] = useState(true);
  const [pct, setPct] = useState(12);

  useEffect(() => {
    const t = setTimeout(() => setPct(100), 120);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (active) return;
    const t = setTimeout(() => setVisible(false), 700);
    return () => clearTimeout(t);
  }, [active]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[80] grid place-items-center bg-bg transition-opacity duration-700 ${
        active ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-live="polite"
      aria-busy={active}
    >
      <div className="w-[min(420px,86vw)] px-2">
        <p className="eyebrow">{meta.title.split('—')[0].trim()}</p>
        <h1 className="mt-3 text-[clamp(1.8rem,5vw,2.8rem)] text-ink">{person.name}</h1>
        <p className="mt-2 font-mono text-[12px] text-muted">One world. Six chapters.</p>
        <div className="loader-bar mt-7">
          <span style={{ width: `${pct}%`, transition: 'width 1.1s cubic-bezier(.2,.8,.2,1)' }} />
        </div>
        <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-muted">
          <span>building the world</span>
          <span>{pct}%</span>
        </div>
      </div>
    </div>
  );
}
