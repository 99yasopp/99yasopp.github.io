import { timeline } from '../../content';

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="shell">
        <div className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="readable lg:col-span-6">
            <p className="kicker" data-fade>
              04 — Experience
            </p>
            <h2 className="h2 mt-3">
              <span className="mask">
                <span>The trail so far.</span>
              </span>
            </h2>
            <p className="mt-4 max-w-[32rem] text-[0.98rem] leading-relaxed text-[var(--ink-soft)]" data-fade>
              Milestones from 2021 to 2026. The short version: a Minesweeper, a baccalaureate,
              NHSAT, and two applications.
            </p>

            <div className="timeline mt-8">
              <div className="timeline-fill" aria-hidden="true" />
              {timeline.map((item, index) => (
                <div key={`${item.year}-${index}`} className="timeline-item pb-7">
                  <p className="font-mono text-[0.7rem] tracking-[0.14em] text-[var(--accent)]">
                    {item.year}
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-[var(--ink)]">{item.title}</h3>
                  <p className="mt-1 max-w-[30rem] text-sm leading-relaxed text-[var(--muted)]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
