import { about, chapters, languages, person, projects, skills, type Chapter } from '../content';
import { chapterFor } from '../lib/scroll';
import { useStore } from '../store';
import { ContactForm } from './Contact';

function Dots({ level }: { level: number }) {
  return (
    <span className="flex shrink-0 items-center gap-[3px]" aria-label={`${level} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={`size-[5px] rounded-full ${n <= level ? 'bg-accent' : 'bg-[var(--line-strong)]'}`}
        />
      ))}
    </span>
  );
}

function Body({ chapter }: { chapter: Chapter }) {
  const openProject = useStore((s) => s.openProject);

  switch (chapter.id) {
    case 'arrival':
      return (
        <>
          <h1 className="mt-2 text-[clamp(1.6rem,4.2vw,2.4rem)]">{person.name}</h1>
          <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
            {person.role} · {person.place}
          </p>
          <p className="mt-3 text-[14px] leading-relaxed text-inksoft">{person.tagline}</p>
          <p className="mt-4 font-mono text-[11px] text-accent">{chapter.hint}</p>
        </>
      );

    case 'about':
      return (
        <>
          <p className="text-[13.5px] leading-relaxed text-inksoft">{about.intro[0]}</p>
          <p className="mt-2.5 text-[13.5px] leading-relaxed text-inksoft">{about.intro[1]}</p>
          <p className="mt-3 font-mono text-[11px] text-muted">{person.school}</p>
        </>
      );

    case 'skills':
      return (
        <div className="space-y-4">
          {skills.map((group) => (
            <div key={group.group}>
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  {group.group}
                </h3>
                <span className="font-mono text-[10px] text-muted">{group.hint}</span>
              </div>
              <ul className="mt-1.5 space-y-1">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-3 border-b border-line/60 pb-1 last:border-0"
                    title={item.note}
                  >
                    <span className="text-[13px]">{item.name}</span>
                    <Dots level={item.level} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="font-mono text-[10.5px] text-muted">
            {languages.map((l) => `${l.name} ${l.level}`).join(' · ')}
          </p>
        </div>
      );

    case 'projects':
      return (
        <ul className="space-y-2">
          {projects.map((project) => (
            <li key={project.id}>
              <button
                onClick={() => openProject(project.id)}
                className="group flex w-full items-center justify-between gap-3 rounded-lg border border-line bg-[color-mix(in_oklab,var(--panel)_55%,transparent)] px-3 py-2.5 text-left transition-colors hover:border-accent"
              >
                <span>
                  <span className="block text-[14px] font-medium">{project.name}</span>
                  <span className="block text-[12px] text-muted">{project.tagline}</span>
                </span>
                <span className="shrink-0 font-mono text-[10px] text-accent transition-transform group-hover:translate-x-0.5">
                  open →
                </span>
              </button>
            </li>
          ))}
        </ul>
      );

    case 'experience':
      return (
        <ol className="space-y-3">
          {about.timeline.map((item, i) => (
            <li key={`${item.year}-${i}`} className="grid grid-cols-[46px_1fr] gap-3">
              <span className="font-mono text-[11px] text-accent">{item.year}</span>
              <span>
                <span className="block text-[13px] leading-tight">{item.title}</span>
                <span className="mt-0.5 block text-[12px] leading-snug text-muted">{item.body}</span>
              </span>
            </li>
          ))}
        </ol>
      );

    case 'contact':
      return (
        <>
          <div className="flex flex-wrap gap-2">
            <a href={`mailto:${person.email}`} className="btn btn-solid">
              Email me
            </a>
            <a href={person.github} target="_blank" rel="noreferrer" className="btn">
              GitHub ↗
            </a>
          </div>
          <p className="mt-2 font-mono text-[11px] text-muted">{person.email}</p>
          <ContactForm />
        </>
      );
  }
}

export function ChapterPanel() {
  const progress = useStore((s) => s.progress);
  const active = chapterFor(progress);

  return (
    <div className="pointer-events-none fixed inset-0 z-30">
      {chapters.map((chapter, i) => {
        const isActive = active === i;
        return (
          <section
            key={chapter.id}
            aria-label={`${chapter.kicker}: ${chapter.title}`}
            inert={!isActive}
            className={[
              'panel chapter-panel pointer-events-auto absolute left-3 right-3 bottom-[8.6rem] max-h-[46vh] overflow-y-auto p-4 sm:p-5',
              'sm:bottom-auto sm:top-[4.8rem] sm:max-h-[calc(100vh-12rem)] sm:w-[min(400px,34vw)] sm:p-6',
              i % 2 === 0 ? 'sm:left-6 sm:right-auto' : 'sm:right-6 sm:left-auto',
              isActive ? 'is-active' : 'is-idle',
            ].join(' ')}
          >
            <p className="eyebrow">{chapter.kicker}</p>
            {chapter.id !== 'arrival' && (
              <h2 className="mt-1 text-[clamp(1.15rem,2.6vw,1.5rem)]">{chapter.title}</h2>
            )}
            {chapter.id !== 'arrival' && (
              <p className="mt-1.5 text-[12.5px] leading-snug text-muted">{chapter.lede}</p>
            )}
            <div className="mt-3">
              <Body chapter={chapter} />
            </div>
          </section>
        );
      })}
    </div>
  );
}
