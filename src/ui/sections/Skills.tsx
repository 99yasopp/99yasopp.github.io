import { languages, skills } from '../../content';

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="shell">
        <div className="lg:grid lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="readable lg:col-span-7 lg:col-start-6">
            <p className="kicker" data-fade>
              02 — Skills
            </p>
            <h2 className="h2 mt-3 max-w-[18ch]">
              <span className="mask">
                <span>What I actually use.</span>
              </span>
            </h2>
            <p className="mt-4 max-w-[34rem] text-[0.98rem] leading-relaxed text-[var(--ink-soft)]" data-fade>
              Honest levels: what I use without looking, what I ship with, and what I am still
              learning. The ring around the object has one satellite per group.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2" data-stag>
              {skills.map((group, groupIndex) => (
                <div
                  key={group.group}
                  className={`card p-5 ${groupIndex === 2 ? 'sm:col-span-2' : ''}`}
                >
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-[var(--accent)]">
                    {group.group}
                  </p>
                  <p className="mt-1 text-xs text-[var(--muted)]">{group.hint}</p>
                  <ul
                    className={
                      groupIndex === 2
                        ? 'mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2'
                        : 'mt-4 space-y-3'
                    }
                  >
                    {group.items.map((item) => (
                      <li key={item.name}>
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-sm font-medium text-[var(--ink)]">{item.name}</span>
                          <span
                            className="flex shrink-0 gap-1"
                            aria-label={`${item.level} out of 5`}
                          >
                            {[1, 2, 3, 4, 5].map((n) => (
                              <i
                                key={n}
                                aria-hidden="true"
                                className={`h-1.5 w-1.5 rounded-full ${
                                  n <= item.level
                                    ? 'bg-[var(--accent)]'
                                    : 'bg-[var(--line-strong)]'
                                }`}
                              />
                            ))}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[0.72rem] leading-snug text-[var(--muted)]">
                          {item.note}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2" data-fade>
              <span className="kicker">Languages</span>
              {languages.map((language) => (
                <span key={language.name} className="text-sm text-[var(--ink-soft)]">
                  {language.name}
                  <span className="ml-1.5 font-mono text-[0.68rem] text-[var(--muted)]">
                    {language.level}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
