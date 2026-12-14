import { about, facts, languages, person, projects, skills } from '../content';

/**
 * The accessible version: the same content as the 3D scene, in plain
 * semantic HTML. Reachable from the top bar, from the keyboard nav, and at #plain.
 */
export function Plain({ onBack }: { onBack: () => void }) {
  return (
    <main lang="en" className="mx-auto w-full max-w-[860px] px-5 pb-24 pt-10 sm:px-8">
      <div className="mb-8 flex items-center justify-between gap-4">
        <button onClick={onBack} className="btn">
          ← Back to the desk
        </button>
        <span className="font-mono text-[11px] text-muted">{person.year}</span>
      </div>

      <header className="border-b border-line pb-8">
        <h1 className="font-display text-[clamp(2rem,5vw,3rem)] font-semibold leading-[1.05]">{person.name}</h1>
        <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.16em] text-muted">
          {person.role} · {person.place} · {person.year}
        </p>
        <p className="mt-4 max-w-[58ch] text-[15.5px] leading-relaxed text-inksoft">{person.tagline}</p>
        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[14px]">
          <a className="text-accent underline underline-offset-4" href={`mailto:${person.email}`}>
            {person.email}
          </a>
          <a className="text-accent underline underline-offset-4" href={person.github} target="_blank" rel="noopener noreferrer">
            {person.githubLabel}
          </a>
        </p>
      </header>

      <section className="mt-10" aria-labelledby="p-about">
        <h2 id="p-about" className="font-display text-xl font-semibold">
          About
        </h2>
        <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-inksoft">
          {about.intro.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </section>

      <section className="mt-10" aria-labelledby="p-path">
        <h2 id="p-path" className="font-display text-xl font-semibold">
          Path
        </h2>
        <ol className="mt-4 space-y-4">
          {about.timeline.map((item) => (
            <li key={item.year + item.title} className="grid grid-cols-[64px_1fr] gap-4">
              <span className="pt-0.5 font-mono text-[12px] text-muted">{item.year}</span>
              <div>
                <h3 className="text-[14.5px] font-medium">{item.title}</h3>
                <p className="text-[14px] leading-relaxed text-inksoft">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-10" aria-labelledby="p-work">
        <h2 id="p-work" className="font-display text-xl font-semibold">
          Projects
        </h2>
        <div className="mt-4 space-y-8">
          {projects.map((p) => (
            <article key={p.id}>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{p.meta}</p>
              <h3 className="mt-1 font-display text-[17px] font-semibold">{p.name}</h3>
              <div className="mt-2 space-y-2 text-[14px] leading-relaxed text-inksoft">
                {p.body.map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
              </div>
              <p className="mt-2 font-mono text-[11.5px] text-muted">{p.stack.join(' · ')}</p>
              {p.links.length > 0 && (
                <p className="mt-2 flex gap-4 text-[13.5px]">
                  {p.links.map((l) => (
                    <a key={l.href} className="text-accent underline underline-offset-4" href={l.href} target="_blank" rel="noopener noreferrer">
                      {l.label}
                    </a>
                  ))}
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10" aria-labelledby="p-skills">
        <h2 id="p-skills" className="font-display text-xl font-semibold">
          Skills
        </h2>
        <div className="mt-4 space-y-5">
          {skills.map((group) => (
            <div key={group.group}>
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-muted">{group.group}</h3>
              <ul className="mt-1.5 space-y-1">
                {group.items.map((s) => (
                  <li key={s.name} className="text-[14px]">
                    <span className="font-medium">{s.name}</span>
                    <span className="text-muted"> — {s.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-widest text-muted">Languages</h3>
            <p className="mt-1.5 text-[14px] text-inksoft">
              {languages.map((l) => `${l.name} (${l.level})`).join(' · ')}
            </p>
          </div>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="p-facts">
        <h2 id="p-facts" className="font-display text-xl font-semibold">
          Outside the desk
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14px] leading-relaxed text-inksoft">
          {facts.map((f) => (
            <li key={f.slice(0, 20)}>{f}</li>
          ))}
        </ul>
      </section>

      <section className="mt-10 border-t border-line pt-8" aria-labelledby="p-contact">
        <h2 id="p-contact" className="font-display text-xl font-semibold">
          Contact
        </h2>
        <p className="mt-2 max-w-[54ch] text-[15px] leading-relaxed text-inksoft">{person.availability}</p>
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[14px]">
          <a className="text-accent underline underline-offset-4" href={`mailto:${person.email}`}>
            {person.email}
          </a>
          <a className="text-accent underline underline-offset-4" href={person.github} target="_blank" rel="noopener noreferrer">
            {person.githubLabel}
          </a>
        </p>
      </section>

      <footer className="mt-12 font-mono text-[11px] text-muted">
        {person.familyName} {person.name.split(' ').slice(1).join(' ')} · {person.year}
      </footer>
    </main>
  );
}
