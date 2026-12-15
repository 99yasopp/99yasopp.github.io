import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { palettes, type ThemeName } from '../config';
import { sections } from '../content';
import { useStore } from '../store';
import { clamp, mix, smoothstep } from './color';

gsap.registerPlugin(ScrollTrigger);

/** Read by the 3D rig every frame; never triggers React renders. */
export const scrollState = { progress: 0, continuous: 0, section: 0 };

const ids = sections.map((s) => s.id);
let lenis: Lenis | null = null;
let elements: HTMLElement[] = [];
let tops: number[] = [];
let cards: HTMLElement[] = [];
let maxScroll = 1;
let currentSection = -1;
let currentProject = -1;
let layers: Record<ThemeName, HTMLElement> | null = null;
let tick: (time: number) => void = () => {};
let observer: ResizeObserver | null = null;

function measure() {
  elements = ids
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => Boolean(el));
  tops = elements.map((el) => el.getBoundingClientRect().top + window.scrollY);
  maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  cards = Array.from(document.querySelectorAll<HTMLElement>('[data-project-card]'));
}

function paintPalette(continuous: number) {
  const last = ids.length - 1;
  const c = clamp(continuous, 0, last);
  const i = Math.min(Math.floor(c), last - 1);
  const t = c - i;

  (['light', 'dark'] as ThemeName[]).forEach((theme) => {
    const el = layers?.[theme];
    if (!el) return;
    const a = palettes[theme][ids[i]];
    const b = palettes[theme][ids[i + 1]];
    el.style.setProperty('--a', mix(a.bg[0], b.bg[0], t));
    el.style.setProperty('--b', mix(a.bg[1], b.bg[1], t));
    el.style.setProperty('--c', mix(a.bg[2], b.bg[2], t));
    el.style.setProperty('--b1', mix(a.blob[0], b.blob[0], t));
    el.style.setProperty('--b2', mix(a.blob[1], b.blob[1], t));
    el.style.setProperty('--obj', mix(a.object, b.object, t));
    document.documentElement.style.setProperty(
      `--obj-${theme}`,
      mix(a.object, b.object, t),
    );
  });
}

function update() {
  const y = window.scrollY;
  let i = 0;
  while (i < tops.length - 1 && tops[i + 1] <= y) i++;
  const top = tops[i] ?? 0;
  const end = tops[i + 1] ?? top + (elements[i]?.offsetHeight ?? 1);
  const p = clamp((y - top) / Math.max(1, end - top), 0, 1);

  // Hold the current state while a section is read, morph near its end.
  const continuous = Math.min(tops.length - 1, i + smoothstep(0.45, 0.94, p));
  scrollState.continuous = continuous;
  scrollState.section = i;
  scrollState.progress = clamp(y / maxScroll, 0, 1);

  paintPalette(continuous);

  const bar = document.getElementById('progress-bar');
  if (bar) bar.style.transform = `scaleX(${scrollState.progress})`;

  const store = useStore.getState();
  if (currentSection !== i) {
    currentSection = i;
    store.setSection(i);
  }

  let project = 0;
  const mid = window.innerHeight * 0.5;
  cards.forEach((card, index) => {
    if (card.getBoundingClientRect().top <= mid) project = index;
  });
  if (project !== currentProject) {
    currentProject = project;
    store.setActiveProject(project);
  }
}

export function initScroll() {
  if (lenis) return;
  layers = {
    light: document.getElementById('bg-light') as HTMLElement,
    dark: document.getElementById('bg-dark') as HTMLElement,
  };
  measure();
  update();

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  lenis = new Lenis({
    lerp: reduce ? 1 : 0.09,
    smoothWheel: !reduce,
    touchMultiplier: 1.4,
  });
  lenis.on('scroll', update);
  lenis.on('scroll', ScrollTrigger.update);

  tick = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const onResize = () => {
    measure();
    update();
  };
  window.addEventListener('resize', onResize);
  observer = new ResizeObserver(onResize);
  observer.observe(document.body);
  void document.fonts.ready.then(onResize);

  ScrollTrigger.refresh();
}

export function scrollToId(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  if (lenis) lenis.scrollTo(target, { duration: 1.15 });
  else target.scrollIntoView({ behavior: 'smooth' });
}

export function stopScroll() {
  lenis?.stop();
}

export function startScroll() {
  lenis?.start();
}
