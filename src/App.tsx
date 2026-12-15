import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { meta, otherSite, person } from './content';
import { hasWebGL, usePrefersReducedMotion } from './lib/hooks';
import { initScroll, scrollToId } from './lib/scroll';
import { useStore } from './store';
import { CssObject } from './ui/CssObject';
import { CursorGlow } from './ui/CursorGlow';
import { Nav } from './ui/Nav';
import { ProjectModal } from './ui/ProjectModal';
import { SectionDots } from './ui/SectionDots';
import { About } from './ui/sections/About';
import { Contact } from './ui/sections/Contact';
import { Experience } from './ui/sections/Experience';
import { Hero } from './ui/sections/Hero';
import { Projects } from './ui/sections/Projects';
import { Skills } from './ui/sections/Skills';

gsap.registerPlugin(ScrollTrigger);

const Scene = lazy(() => import('./three/Scene'));

class SceneBoundary extends Component<
  { children: ReactNode; onFail: () => void },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onFail();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function App() {
  const theme = useStore((s) => s.theme);
  const reduce = usePrefersReducedMotion();
  const webgl = useMemo(hasWebGL, []);
  const [sceneFailed, setSceneFailed] = useState(false);

  useEffect(() => {
    initScroll();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('one-object-theme', theme);
    } catch {
      /* private mode: remember nothing */
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', meta.themeColor[theme]);
  }, [theme]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 't') return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      useStore.getState().toggleTheme();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useLayoutEffect(() => {
    if (reduce) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.mask > span').forEach((span) => {
        const mask = span.parentElement;
        if (!mask) return;
        gsap.fromTo(
          span,
          { yPercent: 115 },
          {
            yPercent: 0,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: { trigger: mask, start: 'top 92%' },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-fade]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 90%' },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-stag]').forEach((group) => {
        gsap.fromTo(
          Array.from(group.children),
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: { trigger: group, start: 'top 88%' },
          },
        );
      });

      const timeline = document.querySelector('.timeline');
      const fill = document.querySelector<HTMLElement>('.timeline-fill');
      if (timeline && fill) {
        gsap.fromTo(
          fill,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timeline,
              start: 'top 78%',
              end: 'bottom 70%',
              scrub: true,
            },
          },
        );
      }

      const slots = gsap.utils.toArray<HTMLElement>('.project-slot');
      slots.forEach((slot, index) => {
        const next = slots[index + 1];
        if (!next) return;
        gsap.to(slot, {
          scale: 0.94,
          opacity: 0.55,
          ease: 'none',
          scrollTrigger: {
            trigger: next,
            start: 'top bottom',
            end: 'top 25%',
            scrub: true,
          },
        });
      });
    });

    return () => ctx.revert();
  }, [reduce]);

  const showScene = webgl && !sceneFailed;

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-[var(--accent-ink)]"
      >
        Skip to content
      </a>

      <div className="progress" aria-hidden="true">
        <i id="progress-bar" />
      </div>

      <div className="bg-stack" aria-hidden="true">
        <div id="bg-light" className="bg-layer" data-layer="light">
          <span className="blob blob-a" />
          <span className="blob blob-b" />
        </div>
        <div id="bg-dark" className="bg-layer" data-layer="dark">
          <span className="blob blob-a" />
          <span className="blob blob-b" />
        </div>
      </div>
      <div className="grain" aria-hidden="true" />

      {showScene ? (
        <SceneBoundary onFail={() => setSceneFailed(true)}>
          <Suspense fallback={<CssObject />}>
            <Scene />
          </Suspense>
        </SceneBoundary>
      ) : (
        <CssObject />
      )}

      <Nav />
      <SectionDots />
      <CursorGlow />

      <main className="page">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <footer className="page">
        <div className="shell flex flex-col gap-4 border-t border-[var(--line)] py-8 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {person.name} · Algiers. One object, built with React and Three.js.
          </p>
          <div className="flex flex-wrap gap-5">
            <a
              className="transition-colors hover:text-[var(--accent)]"
              href={person.github}
              target="_blank"
              rel="noreferrer noopener"
            >
              GitHub ↗
            </a>
            <a
              className="transition-colors hover:text-[var(--accent)]"
              href={otherSite.href}
            >
              {otherSite.name} ↗
            </a>
            <button
              type="button"
              className="transition-colors hover:text-[var(--accent)]"
              onClick={() => scrollToId('hero')}
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </footer>

      <ProjectModal />
    </>
  );
}
