import { projects } from '../../content';
import { useStore } from '../../store';

export function Projects() {
  const open = useStore((s) => s.open);

  return (
    <section id="projects" className="section items-start">
      <div className="shell w-full">
        <div className="lg:grid lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[26vh]">
              <p className="kicker" data-fade>
                03 — Projects
              </p>
              <h2 className="h2 mt-3 max-w-[14ch]">
                <span className="mask">
                  <span>Three things I built.</span>
                </span>
              </h2>
              <p
                className="mt-4 max-w-[26rem] text-[0.98rem] leading-relaxed text-[var(--ink-soft)]"
                data-fade
              >
                Two applications and the first program I was proud of. Each card pins while the
                next slides over it; the cube turns to the active project.
              </p>
              <p className="mt-5 font-mono text-[0.68rem] text-[var(--muted)]" data-fade>
                Click a card for the full story.
              </p>
            </div>
          </div>

          <div className="project-stack mt-10 lg:col-span-6 lg:col-start-7 lg:mt-0">
            {projects.map((project, index) => (
              <div key={project.id} className="project-slot">
                <button
                  type="button"
                  data-project-card
                  aria-haspopup="dialog"
                  onClick={() => open(index)}
                  className="project-card"
                >
                  <span className="flex items-start justify-between gap-4">
                    <span className="font-mono text-[0.7rem] tracking-[0.14em] text-[var(--accent)]">
                      0{index + 1} / 0{projects.length}
                    </span>
                    <span className="font-mono text-[0.7rem] text-[var(--muted)]">
                      {project.year}
                    </span>
                  </span>

                  <span className="block">
                    <span className="block font-grotesk text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
                      {project.name}
                    </span>
                    <span className="mt-3 block max-w-[26rem] text-[1rem] leading-relaxed text-[var(--ink-soft)]">
                      {project.tagline}
                    </span>
                  </span>

                  <span className="flex flex-wrap items-center justify-between gap-3">
                    <span className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 3).map((item) => (
                        <span key={item} className="tag">
                          {item}
                        </span>
                      ))}
                    </span>
                    <span className="text-sm font-medium text-[var(--accent)]">Open details →</span>
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
