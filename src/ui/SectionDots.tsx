import { sections } from '../content';
import { scrollToId } from '../lib/scroll';
import { useStore } from '../store';

export function SectionDots() {
  const active = useStore((s) => s.section);
  return (
    <nav className="dots" aria-label="Section indicator">
      {sections.map((section, index) => (
        <button
          key={section.id}
          type="button"
          className="dot"
          aria-current={active === index ? 'true' : undefined}
          aria-label={`Go to ${section.label}`}
          onClick={() => scrollToId(section.id)}
        >
          <span aria-hidden="true">{section.label}</span>
        </button>
      ))}
    </nav>
  );
}
