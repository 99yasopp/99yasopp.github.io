import { useEffect, useRef } from 'react';
import { projects } from '../content';
import { startScroll, stopScroll } from '../lib/scroll';
import { useStore } from '../store';

export function ProjectModal() {
  const index = useStore((s) => s.openProject);
  const close = useStore((s) => s.close);
  const modal = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (index === null) return;
    restoreFocus.current = document.activeElement as HTMLElement | null;
    stopScroll();
    document.documentElement.classList.add('no-scroll');

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
        return;
      }
      if (event.key !== 'Tab' || !modal.current) return;
      const focusable = Array.from(
        modal.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKey);
    const timer = window.setTimeout(() => closeButton.current?.focus(), 40);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('no-scroll');
      startScroll();
      restoreFocus.current?.focus();
    };
  }, [index, close]);

  if (index === null) return null;
  const project = projects[index];

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        ref={modal}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
      >
        <div className="mb-6 flex items-start justify-between gap-6">
          <div>
            <p className="kicker">
              {project.meta} · {project.year}
            </p>
            <h2 id="project-title" className="mt-2 font-[var(--font-grotesk)] text-3xl font-semibold tracking-tight sm:text-4xl">
              {project.name}
            </h2>
          </div>
          <button
            ref={closeButton}
            type="button"
            onClick={close}
            aria-label="Close project details"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--line)] text-[var(--ink-soft)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <p className="text-lg text-[var(--ink)]">{project.tagline}</p>

        <div className="mt-5 space-y-4 text-[0.98rem] leading-relaxed text-[var(--ink-soft)]">
          {project.body.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span key={item} className="tag">
              {item}
            </span>
          ))}
        </div>

        {project.links.length > 0 && (
          <div className="mt-7 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.href}
                className="btn btn-ghost"
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
              >
                {link.label}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}

        <p className="mt-7 font-mono text-[0.68rem] text-[var(--muted)]">Esc closes this view.</p>
      </div>
    </div>
  );
}
