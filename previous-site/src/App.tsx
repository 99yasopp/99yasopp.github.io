import { Canvas } from '@react-three/fiber';
import { useEffect, useState } from 'react';
import { SCROLL_VH } from './config';
import { chapters } from './content';
import { setAmbience, setSound as applySound } from './lib/audio';
import { supportsWebGL, useKonami, useReducedMotion } from './lib/hooks';
import { runtime } from './lib/runtime';
import { chapterFor, initScroll, jumpToChapter, nearestChapter } from './lib/scroll';
import { useStore } from './store';
import { Scene } from './three/Scene';
import { ChapterPanel } from './ui/ChapterPanel';
import { Hud } from './ui/Hud';
import { Loader } from './ui/Loader';
import { MorphWipe } from './ui/MorphWipe';
import { Plain } from './ui/Plain';
import { ProjectModal } from './ui/ProjectModal';
import { Toast } from './ui/Toast';

export default function App() {
  const theme = useStore((s) => s.theme);
  const sound = useStore((s) => s.sound);
  const quality = useStore((s) => s.quality);
  const isLoaded = useStore((s) => s.isLoaded);
  const progress = useStore((s) => s.progress);
  const reduced = useReducedMotion();
  const [webgl] = useState(supportsWebGL);
  const [plain, setPlain] = useState(() => location.hash === '#plain');
  const [ready, setReady] = useState(false);
  const [announce, setAnnounce] = useState('');

  const active = chapterFor(progress);

  useEffect(() => {
    useStore.getState().setReduced(reduced);
  }, [reduced]);

  useEffect(() => {
    runtime.chapter = chapterFor(progress);
  }, [progress]);

  useEffect(() => {
    runtime.theme = theme;
  }, [theme]);

  useEffect(() => {
    runtime.loaded = isLoaded;
  }, [isLoaded]);

  useEffect(() => {
    if (active === null) return;
    setAnnounce(chapters[active].kicker);
  }, [active]);

  // Theme: DOM attribute, meta theme-color, persisted choice, ambience crossfade.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('journey-theme', theme);
    } catch {
      /* private mode */
    }
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((metaTag) => {
      metaTag.removeAttribute('media');
      metaTag.content = theme === 'terrain' ? '#f3eee2' : '#05070f';
    });
    setAmbience(theme);
  }, [theme]);

  useEffect(() => {
    applySound(sound, useStore.getState().theme);
  }, [sound]);

  useEffect(() => {
    const onHash = () => setPlain(location.hash === '#plain');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.body.dataset.plain = plain ? 'true' : 'false';
  }, [plain]);

  // Smooth scroll + progress, only while the world is on screen.
  useEffect(() => {
    if (plain || !webgl) return;
    return initScroll((p) => useStore.getState().setProgress(p), reduced);
  }, [plain, webgl, reduced]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      const typing =
        !!el &&
        (el.tagName === 'INPUT' ||
          el.tagName === 'TEXTAREA' ||
          el.tagName === 'SELECT' ||
          el.isContentEditable);
      if (typing) return;

      const state = useStore.getState();
      if (e.key === 'Escape') {
        if (state.project) state.closeProject();
        else (document.activeElement as HTMLElement | null)?.blur();
        return;
      }
      if (e.key.toLowerCase() === 't' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        state.toggleTheme({ x: window.innerWidth - 64, y: 52 });
        return;
      }
      if (state.project) return;

      const current = nearestChapter(state.progress);
      const onControl = el?.tagName === 'BUTTON' || el?.tagName === 'A';
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !onControl)) {
        e.preventDefault();
        jumpToChapter(Math.min(chapters.length - 1, current + 1));
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        jumpToChapter(Math.max(0, current - 1));
      } else if (e.key === 'Home') {
        e.preventDefault();
        jumpToChapter(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        jumpToChapter(chapters.length - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Loader: wait for fonts + a short intentional beat, then glide in.
  useEffect(() => {
    let cancelled = false;
    const beat = new Promise((resolve) => setTimeout(resolve, 1100));
    Promise.all([document.fonts.ready, beat]).then(() => {
      if (cancelled) return;
      useStore.getState().setLoaded();
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useKonami(() => {
    window.dispatchEvent(new Event('journey-egg'));
  });

  const backToJourney = () => {
    history.replaceState(null, '', location.pathname + location.search);
    setPlain(false);
    window.scrollTo(0, 0);
  };

  if (!webgl) {
    return (
      <Plain notice="Your browser cannot run WebGL, so here is the readable version of the same journey." />
    );
  }

  if (plain) {
    return <Plain onBack={backToJourney} />;
  }

  return (
    <div className="grain">
      <div className="fixed inset-0 z-0" aria-hidden="true">
        <Canvas
          dpr={quality === 'low' ? [1, 1.4] : [1, 2]}
          shadows={quality === 'high'}
          gl={{
            antialias: quality === 'high',
            powerPreference: 'high-performance',
            alpha: false,
          }}
          camera={{ fov: 55, near: 0.1, far: 900, position: [0, 28, 74] }}
        >
          <Scene />
        </Canvas>
      </div>

      <a href="#plain" className="skip">
        Skip to plain version
      </a>

      <Hud />
      <ChapterPanel />
      <ProjectModal />
      <MorphWipe />
      <Toast />
      <Loader active={!ready} />

      <p className="sr-only" aria-live="polite">
        {announce}
      </p>

      <div style={{ height: `${SCROLL_VH}vh` }} aria-hidden="true" />
    </div>
  );
}
