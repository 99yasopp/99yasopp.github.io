import { Canvas } from '@react-three/fiber';
import { useCallback, useEffect, useState } from 'react';
import * as THREE from 'three';
import { OVERVIEW } from './config';
import { sections } from './content';
import { useKonami } from './hooks';
import { Scene } from './scene/Scene';
import { useUiClick } from './scene/interactive';
import { SECTIONS, useStore } from './store';
import { Loader } from './ui/Loader';
import { MugFact, SectionSheet } from './ui/Overlay';
import { TopBar } from './ui/TopBar';
import { Plain } from './ui/Plain';

export default function App() {
  const theme = useStore((s) => s.theme);
  const section = useStore((s) => s.section);
  const open = useStore((s) => s.open);
  const plain = useStore((s) => s.plain);
  const setPlain = useStore((s) => s.setPlain);
  const ready = useStore((s) => s.ready);
  const quality = useStore((s) => s.quality);
  const [party, setParty] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.mode = theme;
  }, [theme]);

  useEffect(() => {
    if (plain) document.body.dataset.plain = 'true';
    else delete document.body.dataset.plain;
  }, [plain]);

  useEffect(() => {
    if (location.hash === '#plain') setPlain(true);
  }, [setPlain]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') open(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useKonami(
    useCallback(() => {
      setParty(true);
      window.setTimeout(() => setParty(false), 2400);
    }, []),
  );

  if (plain) {
    return (
      <div className="grain min-h-full bg-bg text-ink">
        <Plain
          onBack={() => {
            setPlain(false);
            history.replaceState(null, '', location.pathname);
          }}
        />
      </div>
    );
  }

  return (
    <div className="grain relative h-full w-full overflow-hidden bg-bg text-ink">
      <KeyboardNav />

      <Canvas
        dpr={quality === 'high' ? [1, 2] : [1, 1.5]}
        camera={{ fov: 38, near: 0.05, far: 42, position: [OVERVIEW.px, OVERVIEW.py, OVERVIEW.pz] }}
        gl={{ antialias: quality === 'high', powerPreference: 'high-performance', alpha: false }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
        }}
        onPointerMissed={() => open(null)}
        className="touch-none"
      >
        <Scene />
      </Canvas>

      <Loader />
      <TopBar />
      <SectionSheet />
      <MugFact />

      {ready && !section && (
        <p className="pointer-events-none absolute bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-full border border-line bg-[var(--glass)] px-3.5 py-1.5 text-center font-mono text-[10.5px] text-muted backdrop-blur">
          click anything on the desk<span className="hidden sm:inline"> · pick an object to open a section</span>
        </p>
      )}

      {party && (
        <div className="pointer-events-none fixed inset-0 z-50 grid place-items-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(47,129,247,0.35),transparent_65%)]" />
          <p className="rise font-mono text-[13px] tracking-[0.3em] text-ink">↑↑↓↓←→←→BA</p>
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        {section ? `${sections[section].label} panel open` : 'Desk overview'}
      </p>
    </div>
  );
}

/** Tab order mirror of the 3D objects. Visible as a bar when focused. */
function KeyboardNav() {
  const open = useStore((s) => s.open);
  const setPlain = useStore((s) => s.setPlain);
  const click = useUiClick();

  return (
    <nav aria-label="Sections, keyboard" className="sr-nav">
      <button
        onClick={() => {
          setPlain(true);
          location.hash = 'plain';
        }}
        className="btn"
      >
        Skip to plain version
      </button>
      {SECTIONS.map((id) => (
        <button
          key={id}
          onClick={() => {
            click();
            open(id);
          }}
          className="btn"
        >
          {sections[id].label}
          <span className="text-muted">{sections[id].object}</span>
        </button>
      ))}
    </nav>
  );
}
