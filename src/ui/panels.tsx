import { useEffect, useRef, useState } from 'react';
import {
  about,
  languages,
  person,
  projects,
  skills,
  terminal as termText,
  type Project,
} from '../content';
import { chime } from '../lib/audio';
import { useStore } from '../store';

/* -------------------------------- projects -------------------------------- */
export function ProjectsPanel() {
  const [id, setId] = useState<string | null>(null);
  const project = projects.find((p) => p.id === id);

  if (project) return <ProjectDetail project={project} onBack={() => setId(null)} />;

  return (
    <div className="grid gap-3">
      {projects.map((p, i) => (
        <button
          key={p.id}
          onClick={() => setId(p.id)}
          style={{ animationDelay: `${i * 45}ms` }}
          className="rise group rounded-[var(--radius-sm)] border border-line bg-[var(--bg-2)] p-4 text-left transition-colors hover:border-[var(--line-strong)] hover:bg-[var(--surface)]"
        >
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-[17px] font-semibold">{p.name}</h3>
            <span className="font-mono text-[11px] text-muted">{p.year}</span>
          </div>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-inksoft">{p.tagline}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {p.stack.slice(0, 4).map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </div>
          <span className="mt-3 inline-flex items-center gap-1 text-[12.5px] text-accent">
            Read more
            <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
      ))}
    </div>
  );
}

function ProjectDetail({ project, onBack }: { project: Project; onBack: () => void }) {
  const sound = useStore((s) => s.sound);
  return (
    <article className="rise">
      <button onClick={onBack} className="mb-4 inline-flex items-center gap-1.5 text-[12.5px] text-muted hover:text-ink">
        <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M19 12H5M11 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        All projects
      </button>

      <p className="font-mono text-[11px] uppercase tracking-widest text-muted">{project.meta}</p>
      <h3 className="mt-1 font-display text-2xl font-semibold">{project.name}</h3>

      <div className="mt-4 space-y-3 text-[14px] leading-relaxed text-inksoft">
        {project.body.map((para) => (
          <p key={para.slice(0, 24)}>{para}</p>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <span key={s} className="chip">
            {s}
          </span>
        ))}
      </div>

      {project.links.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound && chime()}
              className="btn btn-primary"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

/* --------------------------------- about ---------------------------------- */
export function AboutPanel() {
  const [page, setPage] = useState(0);

  return (
    <div>
      <div className="mb-4 flex gap-1.5" role="tablist" aria-label="Notebook pages">
        {about.pages.map((label, i) => (
          <button
            key={label}
            role="tab"
            aria-selected={page === i}
            onClick={() => setPage(i)}
            className={`rounded-full px-3 py-1 text-[12px] transition-colors ${
              page === i ? 'bg-[var(--accent-soft)] text-ink' : 'text-muted hover:text-ink'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div key={page} className="page-flip">
        {page === 0 ? (
          <div className="space-y-3 text-[14px] leading-relaxed text-inksoft">
            {about.intro.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            <p className="pt-1 font-mono text-[11.5px] text-muted">
              {person.school.acronym} · {person.place} · {person.year}
            </p>
          </div>
        ) : (
          <ol className="relative space-y-0 border-l border-line pl-5">
            {about.timeline.map((item) => (
              <li key={item.year + item.title} className="relative pb-5 last:pb-0">
                <span className="absolute -left-[25px] top-1.5 size-2 rounded-full bg-accent ring-4 ring-[var(--bg)]" />
                <span className="font-mono text-[11px] text-muted">{item.year}</span>
                <h4 className="mt-0.5 text-[14px] font-medium">{item.title}</h4>
                <p className="mt-0.5 text-[13px] leading-relaxed text-inksoft">{item.body}</p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}

/* --------------------------------- skills --------------------------------- */
export function SkillsPanel() {
  return (
    <div className="space-y-6">
      {skills.map((group, gi) => (
        <section key={group.group} className="rise" style={{ animationDelay: `${gi * 60}ms` }}>
          <div className="mb-2 flex items-baseline justify-between gap-3">
            <h3 className="font-display text-[13px] font-semibold uppercase tracking-wider text-ink">{group.group}</h3>
            <span className="font-mono text-[10.5px] text-muted">{group.hint}</span>
          </div>
          <ul className="space-y-2">
            {group.items.map((skill) => (
              <li key={skill.name} className="grid grid-cols-[1fr_auto] items-baseline gap-3">
                <div>
                  <span className="text-[13.5px] font-medium">{skill.name}</span>
                  <p className="text-[12px] leading-snug text-muted">{skill.note}</p>
                </div>
                <div className="flex gap-1" aria-label={`${skill.level} out of 5`}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <span
                      key={i}
                      className="block h-1.5 w-4 rounded-full"
                      style={{ background: i <= skill.level ? 'var(--accent)' : 'var(--line)' }}
                    />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section>
        <h3 className="mb-2 font-display text-[13px] font-semibold uppercase tracking-wider">Languages</h3>
        <div className="flex flex-wrap gap-2">
          {languages.map((l) => (
            <span key={l.name} className="chip">
              {l.name} · {l.level}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}

/* -------------------------------- contact --------------------------------- */
export function ContactPanel() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const sound = useStore((s) => s.sound);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello from ${name.trim() || 'your site'}`);
    const body = encodeURIComponent(`${message}\n\n— ${name.trim() || 'a visitor'}`);
    location.href = `mailto:${person.email}?subject=${subject}&body=${body}`;
    if (sound) chime();
  };

  return (
    <div className="space-y-5">
      <p className="text-[14px] leading-relaxed text-inksoft">{person.availability}</p>

      <div className="grid gap-2">
        <a
          href={`mailto:${person.email}`}
          className="flex items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-line bg-[var(--bg-2)] px-4 py-3 transition-colors hover:border-[var(--line-strong)]"
        >
          <span>
            <span className="block font-mono text-[10.5px] uppercase tracking-wider text-muted">Email</span>
            <span className="text-[13.5px]">{person.email}</span>
          </span>
          <span aria-hidden="true" className="text-muted">↗</span>
        </a>
        <a
          href={person.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-line bg-[var(--bg-2)] px-4 py-3 transition-colors hover:border-[var(--line-strong)]"
        >
          <span>
            <span className="block font-mono text-[10.5px] uppercase tracking-wider text-muted">GitHub</span>
            <span className="text-[13.5px]">{person.githubLabel}</span>
          </span>
          <span aria-hidden="true" className="text-muted">↗</span>
        </a>
      </div>

      <form onSubmit={send} className="space-y-2.5">
        <div>
          <label htmlFor="c-name" className="mb-1 block font-mono text-[10.5px] uppercase tracking-wider text-muted">
            Your name
          </label>
          <input
            id="c-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-[var(--radius-sm)] border border-line bg-[var(--bg-2)] px-3 py-2 text-[13.5px] outline-none focus:border-accent"
            placeholder="Ada Lovelace"
          />
        </div>
        <div>
          <label htmlFor="c-msg" className="mb-1 block font-mono text-[10.5px] uppercase tracking-wider text-muted">
            Message
          </label>
          <textarea
            id="c-msg"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            required
            className="w-full resize-y rounded-[var(--radius-sm)] border border-line bg-[var(--bg-2)] px-3 py-2 text-[13.5px] outline-none focus:border-accent"
            placeholder="What are you building?"
          />
        </div>
        <button type="submit" className="btn btn-primary w-full justify-center">
          Open mail app
        </button>
        <p className="font-mono text-[10.5px] leading-relaxed text-muted">
          No backend here: this builds a mailto link and opens your mail client.
        </p>
      </form>
    </div>
  );
}

/* -------------------------------- terminal -------------------------------- */
type Line = { kind: 'in' | 'out'; text: string };

export function TerminalPanel() {
  const toggleTheme = useStore((s) => s.toggleTheme);
  const sound = useStore((s) => s.sound);
  const [lines, setLines] = useState<Line[]>(() => termText.banner.map((text) => ({ kind: 'out' as const, text })));
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const scroller = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
  }, [lines]);

  const run = (raw: string) => {
    const out: string[] = [];
    const cmd = raw.trim().toLowerCase();

    if (cmd === 'clear') {
      setLines([]);
      return;
    }
    if (cmd === 'help') out.push(...termText.help.map(([c, d]) => `  ${c.padEnd(11)} ${d}`));
    else if (cmd === 'about') {
      out.push(...about.intro, '', ...about.timeline.map((t) => `${t.year}  ${t.title} — ${t.body}`));
    } else if (cmd === 'projects') out.push(...projects.map((p) => `${p.name.padEnd(12)} ${p.year}  ${p.tagline}`));
    else if (cmd === 'skills') out.push(...skills.map((g) => `${g.group}: ${g.items.map((i) => i.name).join(', ')}`));
    else if (cmd === 'contact') out.push(person.email, person.githubLabel);
    else if (cmd === 'theme') {
      toggleTheme();
      out.push('theme toggled');
      if (sound) chime();
    } else if (cmd === 'sudo hire-me') out.push(...termText.sudo);
    else if (cmd.length) out.push(`command not found: ${raw.trim()}`, 'try "help"');

    setLines((prev) => [...prev, { kind: 'in', text: raw }, ...out.map((text) => ({ kind: 'out' as const, text }))]);
    if (raw.trim()) setHistory((h) => [raw.trim(), ...h]);
    setCursor(-1);
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault();
      const next = Math.min(cursor + 1, history.length - 1);
      setCursor(next);
      setValue(history[next]);
    } else if (e.key === 'ArrowDown' && history.length) {
      e.preventDefault();
      const next = cursor - 1;
      setCursor(next);
      setValue(next < 0 ? '' : history[next]);
    }
  };

  return (
    <div className="flex h-full flex-col">
      <div
        ref={scroller}
        onClick={() => input.current?.focus()}
        className="min-h-[220px] flex-1 overflow-y-auto rounded-[var(--radius-sm)] border border-line bg-[#060b12] p-3.5 font-mono text-[12px] leading-relaxed text-[#c8d6e6]"
      >
        {lines.map((line, i) => (
          <div key={i} className={line.kind === 'in' ? 'text-ink' : 'whitespace-pre-wrap text-[#9fb3c8]'}>
            {line.kind === 'in' ? (
              <>
                <span className="text-[#34d399]">yasser@algiers</span>
                <span className="text-[#5b7189]">:~$ </span>
                {line.text}
              </>
            ) : (
              line.text || '\u00a0'
            )}
          </div>
        ))}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            run(value);
            setValue('');
          }}
          className="mt-1 flex items-center gap-1"
        >
          <span className="text-[#34d399]">yasser@algiers</span>
          <span className="text-[#5b7189]">:~$</span>
          <input
            ref={input}
            autoFocus
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKey}
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal command"
            className="min-w-0 flex-1 bg-transparent text-ink caret-transparent outline-none"
          />
          <span className="caret" />
        </form>
      </div>
      <p className="mt-2 font-mono text-[10.5px] text-muted">
        Try <span className="text-inksoft">help</span>, <span className="text-inksoft">projects</span>,{' '}
        <span className="text-inksoft">theme</span>. There is one more.
      </p>
    </div>
  );
}
