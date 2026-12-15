import { about } from '../../content';

export function About() {
  return (
    <section id="about" className="section">
      <div className="shell">
        <div className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="readable lg:col-span-6 lg:col-start-7">
            <p className="kicker" data-fade>
              {about.kicker}
            </p>
            <h2 className="h2 mt-3 max-w-[20ch]">
              <span className="mask">
                <span>{about.heading}</span>
              </span>
            </h2>

            <div className="mt-6 max-w-[36rem] space-y-4 text-[0.98rem] leading-relaxed text-[var(--ink-soft)]">
              {about.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} data-fade>
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-8 grid gap-3 sm:grid-cols-3" data-stag>
              {about.facts.map((fact) => (
                <div key={fact.label} className="card p-4">
                  <dt className="font-mono text-lg text-[var(--accent)]">{fact.value}</dt>
                  <dd className="mt-1 text-xs leading-snug text-[var(--muted)]">{fact.label}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 font-mono text-[0.68rem] leading-relaxed text-[var(--muted)]" data-fade>
              {about.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
