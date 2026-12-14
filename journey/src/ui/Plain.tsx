import { about, languages, otherSite, person, projects, skills } from '../content';

export function Plain({ onBack, notice }: { onBack?: () => void; notice?: string }) {
  return (
    <main className="plain-wrap" id="top">
      <p className="eyebrow">The Journey — plain version</p>
      <h1>{person.name}</h1>
      <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
        {person.role} · {person.place}
      </p>
      <p className="mt-4 text-[15px] leading-relaxed text-inksoft">{person.tagline}</p>

      {notice && (
        <p role="status" className="panel mt-5 p-4 text-[13px] text-inksoft">
          {notice}
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-2">
        {onBack && (
          <button onClick={onBack} className="btn btn-solid">
            ← Back to the 3D journey
          </button>
        )}
        <a href={otherSite.href} className="btn">
          {otherSite.label} ↗
        </a>
      </div>

      <section aria-labelledby="about">
        <h2 id="about">About</h2>
        {about.intro.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="mt-3 text-[14.5px] leading-relaxed">
            {paragraph}
          </p>
        ))}
        <p className="mt-3 font-mono text-[12px] text-muted">{person.school}</p>
        <p className="mt-1 font-mono text-[12px] text-muted">{person.availability}</p>
      </section>

      <section aria-labelledby="skills">
        <h2 id="skills">Skills</h2>
        {skills.map((group) => (
          <div key={group.group} className="mt-4">
            <h3>
              {group.group} <span className="font-normal text-muted">— {group.hint}</span>
            </h3>
            <ul className="mt-1 list-disc pl-5 text-[14px] leading-relaxed">
              {group.items.map((item) => (
                <li key={item.name}>
                  {item.name} <span className="text-muted">— {item.note}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="mt-4 font-mono text-[12px] text-muted">
          Languages: {languages.map((l) => `${l.name} (${l.level})`).join(', ')}
        </p>
      </section>

      <section aria-labelledby="projects">
        <h2 id="projects">Projects</h2>
        {projects.map((project) => (
          <article key={project.id} className="mt-5">
            <h3>{project.name}</h3>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
              {project.year} · {project.meta}
            </p>
            <p className="mt-1 text-[14px]">{project.tagline}</p>
            {project.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="mt-2 text-[14px] leading-relaxed">
                {paragraph}
              </p>
            ))}
            <p className="mt-2 font-mono text-[11px] text-muted">{project.stack.join(' · ')}</p>
            {project.links.length > 0 && (
              <p className="mt-2 flex flex-wrap gap-3 text-[13px]">
                {project.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="underline decoration-[var(--accent)] underline-offset-4">
                    {link.label} ↗
                  </a>
                ))}
              </p>
            )}
          </article>
        ))}
      </section>

      <section aria-labelledby="experience">
        <h2 id="experience">Experience</h2>
        <dl className="mt-3 space-y-3">
          {about.timeline.map((item, i) => (
            <div key={`${item.year}-${i}`} className="grid grid-cols-[52px_1fr] gap-3">
              <dt className="font-mono text-[12px] text-accent">{item.year}</dt>
              <dd>
                <p className="text-[14px]">{item.title}</p>
                <p className="text-[13px] text-muted">{item.body}</p>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="contact">
        <h2 id="contact">Contact</h2>
        <p className="mt-3 text-[14px]">
          <a href={`mailto:${person.email}`} className="underline decoration-[var(--accent)] underline-offset-4">
            {person.email}
          </a>
        </p>
        <p className="mt-1 text-[14px]">
          <a href={person.github} target="_blank" rel="noreferrer" className="underline decoration-[var(--accent)] underline-offset-4">
            {person.githubLabel}
          </a>
        </p>
      </section>

      <footer className="mt-10 border-t border-line pt-4 font-mono text-[11px] text-muted">
        <a href={otherSite.href} className="hover:text-ink">
          {otherSite.name} — {otherSite.label} ↗
        </a>
      </footer>
    </main>
  );
}
