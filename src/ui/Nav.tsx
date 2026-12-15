import { scrollToId } from '../lib/scroll';
import { ThemeToggle } from './ThemeToggle';

const links = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'contact', label: 'Contact' },
];

export function Nav() {
  return (
    <header className="header">
      <div className="shell flex items-center justify-between">
        <button
          type="button"
          onClick={() => scrollToId('hero')}
          className="font-mono text-[0.68rem] tracking-[0.2em] text-[var(--ink-soft)] transition-colors hover:text-[var(--accent)]"
          aria-label="Back to the top"
        >
          YY / ONE OBJECT
        </button>

        <nav aria-label="Sections" className="pill flex items-center gap-1 p-1.5 pl-4">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(event) => {
                event.preventDefault();
                scrollToId(link.id);
              }}
              className="hidden rounded-full px-3 py-1.5 text-sm text-[var(--ink-soft)] transition-colors hover:text-[var(--accent)] sm:block"
            >
              {link.label}
            </a>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
