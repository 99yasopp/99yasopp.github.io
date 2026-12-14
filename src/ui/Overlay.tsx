import { useEffect, useRef } from 'react';
import { facts, person, sections } from '../content';
import { useStore } from '../store';
import { AboutPanel, ContactPanel, ProjectsPanel, SkillsPanel, TerminalPanel } from './panels';

const PANELS = {
  projects: ProjectsPanel,
  about: AboutPanel,
  skills: SkillsPanel,
  contact: ContactPanel,
  terminal: TerminalPanel,
} as const;

export function SectionSheet() {
  const section = useStore((s) => s.section);
  const close = useStore((s) => s.open);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (section && section !== 'mug') closeRef.current?.focus({ preventScroll: true });
  }, [section]);

  if (!section || section === 'mug') return null;

  const Panel = PANELS[section];
  const meta = sections[section];

  return (
    <aside
      role="dialog"
      aria-label={`${meta.label} — ${meta.object}`}
      className="pointer-events-auto rise glass absolute inset-x-3 bottom-3 z-30 flex max-h-[55vh] flex-col overflow-hidden rounded-[var(--radius)] md:bottom-3 md:left-auto md:right-3 md:top-[3.6rem] md:max-h-none md:w-[clamp(420px,34vw,540px)]"
    >
      <header className="flex items-start justify-between gap-4 border-b border-line px-5 py-3.5">
        <div>
          <h2 className="font-display text-[15px] font-semibold">{meta.label}</h2>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">{meta.object}</p>
        </div>
        <button
          ref={closeRef}
          onClick={() => close(null)}
          aria-label="Close panel and return to the desk"
          className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:border-linestrong hover:text-ink"
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
        <Panel />
      </div>

      <footer className="flex items-center justify-between gap-3 border-t border-line px-5 py-2.5">
        <button onClick={() => close(null)} className="text-[12px] text-muted hover:text-ink">
          ← Back to the desk
        </button>
        <span className="font-mono text-[10.5px] text-muted">Esc</span>
      </footer>
    </aside>
  );
}

export function MugFact() {
  const section = useStore((s) => s.section);
  const close = useStore((s) => s.open);
  const fact = useStore((s) => s.fact);
  const next = useStore((s) => s.nextFact);

  if (section !== 'mug') return null;

  return (
    <div className="pointer-events-auto rise absolute bottom-4 left-1/2 z-30 w-[min(92vw,430px)] -translate-x-1/2">
      <div className="glass rounded-[var(--radius)] p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">Fun fact</span>
          <span className="font-mono text-[10.5px] text-muted">
            {fact + 1}/{facts.length}
          </span>
        </div>
        <p key={fact} className="rise mt-2 text-[14px] leading-relaxed text-inksoft">
          {facts[fact]}
        </p>
        <div className="mt-3 flex items-center gap-2">
          <button onClick={next} className="btn btn-primary flex-1 justify-center">
            Another one
          </button>
          <button
            onClick={() => close(null)}
            className="btn"
            aria-label="Close the fun fact"
          >
            Close
          </button>
        </div>
        <p className="mt-2.5 font-mono text-[10px] text-muted">
          Steam, coffee, and a mailto: {person.email}
        </p>
      </div>
    </div>
  );
}
