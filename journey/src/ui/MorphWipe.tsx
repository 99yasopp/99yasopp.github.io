import { useEffect, useState } from 'react';
import { useStore, type Theme } from '../store';

const BG: Record<Theme, string> = { terrain: '#f3eee2', city: '#05070f' };

export function MorphWipe() {
  const morph = useStore((s) => s.morph);
  const [wipe, setWipe] = useState<{ to: Theme; x: number; y: number; id: number } | null>(null);

  useEffect(() => {
    if (!morph) return;
    setWipe({ to: morph.to, x: morph.x, y: morph.y, id: Date.now() });
    const timer = setTimeout(() => setWipe(null), 1900);
    return () => clearTimeout(timer);
  }, [morph]);

  if (!wipe) return null;

  return (
    <div
      key={wipe.id}
      className="wipe"
      aria-hidden="true"
      style={
        {
          '--x': `${wipe.x}px`,
          '--y': `${wipe.y}px`,
          '--wipe-color': BG[wipe.to],
        } as React.CSSProperties
      }
    />
  );
}
