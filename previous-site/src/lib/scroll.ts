import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const CHAPTERS = 6;
export const SEGMENTS = CHAPTERS - 1;

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Scroll progress (0..1) -> camera curve parameter. Holds at each stop, travels between. */
export function cameraT(progress: number) {
  const x = Math.min(0.999999, Math.max(0, progress)) * SEGMENTS;
  const seg = Math.min(SEGMENTS - 1, Math.floor(x));
  const u = x - seg;
  // Hold for the first 34% of a segment (reading time), then glide to the next stop.
  return (seg + smoothstep(0.34, 1, u)) / SEGMENTS;
}

/** The chapter the camera is parked at, or null while it travels. */
export function chapterFor(progress: number): number | null {
  const at = cameraT(progress) * SEGMENTS;
  const nearest = Math.round(at);
  if (Math.abs(at - nearest) > 0.09) return null;
  return Math.min(CHAPTERS - 1, Math.max(0, nearest));
}

/** Nearest chapter to the current camera position, travelling or not. */
export function nearestChapter(progress: number) {
  return Math.min(CHAPTERS - 1, Math.max(0, Math.round(cameraT(progress) * SEGMENTS)));
}

/** Scroll offset that parks the camera at chapter i. */
export function offsetForChapter(i: number) {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return (Math.min(CHAPTERS - 1, Math.max(0, i)) / SEGMENTS) * max;
}

let lenis: Lenis | null = null;
let ticker: ((time: number) => void) | null = null;

export function jumpToChapter(i: number) {
  const y = offsetForChapter(i);
  if (lenis) lenis.scrollTo(y, { duration: 1.5 });
  else window.scrollTo({ top: y, behavior: 'smooth' });
}

export function jumpToProgress(p: number) {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const y = Math.min(1, Math.max(0, p)) * max;
  if (lenis) lenis.scrollTo(y, { duration: 1.2 });
  else window.scrollTo({ top: y, behavior: 'smooth' });
}

/**
 * Lenis smooth scroll + a ScrollTrigger that reports progress.
 * Returns a cleanup function. Respects reduced motion (native, no smoothing).
 */
export function initScroll(onProgress: (p: number) => void, reduced: boolean) {
  if (!reduced) {
    lenis = new Lenis({ duration: 1.05, smoothWheel: true, syncTouch: false });
    lenis.on('scroll', ScrollTrigger.update);
    ticker = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);
  }

  const st = ScrollTrigger.create({
    trigger: document.documentElement,
    start: 0,
    end: 'max',
    onUpdate: (self) => onProgress(self.progress),
    onRefresh: (self) => onProgress(self.progress),
  });

  const onNative = () => {
    if (reduced) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      onProgress(max > 0 ? window.scrollY / max : 0);
    }
  };
  window.addEventListener('scroll', onNative, { passive: true });

  return () => {
    st.kill();
    window.removeEventListener('scroll', onNative);
    if (lenis) {
      if (ticker) gsap.ticker.remove(ticker);
      ticker = null;
      lenis.destroy();
      lenis = null;
    }
  };
}
