import { useEffect, useRef } from 'react';
import { projects } from '../content';
import { useStore } from '../store';

export function ProjectModal() {
  const id = useStore((s) => s.project);
  const close = useStore((s) => s.closeProject);
  const closeRef = useRef<HTMLButtonElement>(null);
  const project = projects.find((p) => p.id === id) ?? null;

  useEffect(() => {
    if (project) closeRef.current?.focus({ preventScroll: true });
  }, [project]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop fixed inset-0 z-[65] grid place-items-center p-3 sm:p-6"
      onClick={close}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.name} — project details`}
        className="panel rise max-h-[86vh] w-[min(760px,96vw)] overflow-y-auto p-5 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">
              {project.year} · {project.meta}
            </p>
            <h2 className="mt-1.5 text-[clamp(1.4rem,4vw,2rem)]">{project.name}</h2>
            <p className="mt-1 text-[13.5px] text-inksoft">{project.tagline}</p>
          </div>
          <button ref={closeRef} onClick={close} className="icon-btn shrink-0" aria-label="Close project details">
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Screenshot placeholder, doubles as the project's visual identity. */}
        <div
          className="mt-5 grid h-[180px] place-items-center overflow-hidden rounded-xl border border-line"
          style={{
            background:
              'radial-gradient(120% 140% at 15% 0%, color-mix(in oklab, var(--accent) 26%, transparent), transparent 60%), linear-gradient(140deg, var(--bg-2), color-mix(in oklab, var(--accent) 10%, var(--bg-2)))',
          }}
          aria-hidden="true"
        >
          <span className="font-mono text-[clamp(2rem,7vw,3.4rem)] tracking-tight opacity-25">{project.name}</span>
          <span className="sr-only">Screenshot placeholder</span>
        </div>

        <div className="mt-4 space-y-2.5 text-[13.5px] leading-relaxed text-inksoft">
          {project.body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {project.links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="btn">
              {link.label} ↗
            </a>
          ))}
          <button onClick={close} className="btn ml-auto">
            ← Back to the journey
          </button>
        </div>
      </div>
    </div>
  );
}
