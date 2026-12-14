import { useProgress } from '@react-three/drei';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks';
import { useStore } from '../store';

const MIN_MS = 1500;

/**
 * Nothing in the scene is downloaded, so useProgress usually sits at 0/100.
 * The bar is driven by a floor of MIN_MS and reports real progress the moment
 * a .glb is added to config.MODELS.
 */
export function Loader() {
  const ready = useStore((s) => s.ready);
  const { progress } = useProgress();
  const reduce = useReducedMotion();
  const [floor, setFloor] = useState(reduce);
  const [gone, setGone] = useState(false);
  const [shown, setShown] = useState(0);
  const start = useRef(performance.now());

  useEffect(() => {
    const t = setTimeout(() => setFloor(true), MIN_MS);
    return () => clearTimeout(t);
  }, []);

  const done = ready && floor;

  const shownRef = useRef(0);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const elapsed = performance.now() - start.current;
      const timeBased = Math.min(96, (elapsed / MIN_MS) * 96);
      const target = done ? 100 : Math.max(progress, timeBased);
      shownRef.current += (target - shownRef.current) * 0.18;
      setShown(shownRef.current);
      if (!done || shownRef.current < 99.6) raf = requestAnimationFrame(tick);
      else setShown(100);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [done, progress]);

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setGone(true), 620);
    return () => clearTimeout(t);
  }, [done]);

  if (gone) return null;

  return (
    <div
      aria-hidden={done}
      className={`fixed inset-0 z-50 grid place-items-center bg-[#05080d] transition-opacity duration-500 ${
        done ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="w-[min(78vw,320px)]">
        <div className="flex items-baseline justify-between">
          <span className="font-display text-[15px] font-semibold text-[#e6eef7]">The Living Workspace</span>
          <span className="font-mono text-[11px] text-[#8fa0b3]">{Math.round(shown)}%</span>
        </div>

        <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-[#2f81f7] transition-[width] duration-200 ease-out"
            style={{ width: `${Math.min(100, shown)}%` }}
          />
        </div>

        <p className="mt-3 font-mono text-[10.5px] tracking-wide text-[#6b7f96]">
          powering on · monitor, lamp, led strip
        </p>
      </div>
    </div>
  );
}
