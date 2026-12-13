import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-500.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import './style.css';

import { enUi, fr } from './content.fr';
import { mountGrid } from './dp-grid';
import { mountHero } from './three/hero';

type Lang = 'en' | 'fr';
type Theme = 'dark' | 'light';

const root = document.documentElement;
const langBtn = document.getElementById('lang') as HTMLButtonElement;
const themeBtn = document.getElementById('theme') as HTMLButtonElement;
const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');

const enTitle = document.title;
const enDesc = metaDesc?.content ?? '';

const textEls = Array.from(document.querySelectorAll<HTMLElement>('[data-i18n]'));
for (const el of textEls) el.dataset.en = el.innerHTML;

const ariaEls = Array.from(document.querySelectorAll<HTMLElement>('[data-i18n-aria]'));
for (const el of ariaEls) el.dataset.enAria = el.getAttribute('aria-label') ?? '';

let lang: Lang = 'en';
let theme: Theme = root.dataset.theme === 'light' ? 'light' : 'dark';

function syncControls() {
  const dark = theme === 'dark';
  if (lang === 'fr') {
    themeBtn.textContent = fr[dark ? 'ui.light' : 'ui.dark'];
    themeBtn.setAttribute('aria-label', fr[dark ? 'ui.switchLight' : 'ui.switchDark']);
    langBtn.setAttribute('aria-label', fr['ui.switchEn']);
  } else {
    themeBtn.textContent = dark ? enUi.light : enUi.dark;
    themeBtn.setAttribute('aria-label', dark ? enUi.switchLight : enUi.switchDark);
    langBtn.setAttribute('aria-label', enUi.switchFr);
  }
  langBtn.textContent = lang === 'fr' ? 'EN' : 'FR';
}

function applyLang(next: Lang) {
  lang = next;
  const isFr = next === 'fr';

  for (const el of textEls) {
    const key = el.dataset.i18n ?? '';
    el.innerHTML = isFr ? (fr[key] ?? el.dataset.en ?? '') : (el.dataset.en ?? '');
  }
  for (const el of ariaEls) {
    const key = el.dataset.i18nAria ?? '';
    el.setAttribute('aria-label', isFr ? (fr[key] ?? el.dataset.enAria ?? '') : (el.dataset.enAria ?? ''));
  }

  root.lang = next;
  document.title = isFr ? fr['doc.title'] : enTitle;
  if (metaDesc) metaDesc.content = isFr ? fr['meta.description'] : enDesc;

  try {
    localStorage.setItem('lang', next);
  } catch {
    /* storage blocked, the toggle still works for this visit */
  }
  syncControls();
}

function applyTheme(next: Theme) {
  theme = next;
  root.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    /* storage blocked, the toggle still works for this visit */
  }
  syncControls();
  window.dispatchEvent(new Event('themechange'));
}

langBtn.addEventListener('click', () => applyLang(lang === 'fr' ? 'en' : 'fr'));
themeBtn.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));

let storedLang: string | null = null;
try {
  storedLang = localStorage.getItem('lang');
} catch {
  /* storage blocked */
}

applyLang(storedLang === 'fr' ? 'fr' : 'en');
syncControls();

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealEls = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));

if (reduce) {
  for (const el of revealEls) el.classList.add('in');
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  for (const el of revealEls) {
    const siblings = el.parentElement ? Array.from(el.parentElement.children) : [el];
    el.style.setProperty('--d', `${(siblings.indexOf(el) % 6) * 70}ms`);
    io.observe(el);
  }
}

const tiltEls = Array.from(document.querySelectorAll<HTMLElement>('[data-tilt]'));
if (tiltEls.length && !reduce && matchMedia('(pointer: fine)').matches) {
  for (const el of tiltEls) {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--ry', `${x * 4}deg`);
      el.style.setProperty('--rx', `${-y * 4}deg`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  }
}

const heroCanvas = document.getElementById('hero-canvas') as HTMLCanvasElement | null;
if (heroCanvas) mountHero(heroCanvas);

const gridCanvas = document.getElementById('dp-canvas') as HTMLCanvasElement | null;
const gridCount = document.getElementById('dp-count');
if (gridCanvas && gridCount) mountGrid(gridCanvas, gridCount);
