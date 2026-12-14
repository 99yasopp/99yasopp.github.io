import { sections } from '../content';
import { useUiClick } from '../scene/interactive';
import { SECTIONS, useStore, type Section } from '../store';

export function TopBar() {
  const open = useStore((s) => s.open);
  const section = useStore((s) => s.section);
  const theme = useStore((s) => s.theme);
  const toggleTheme = useStore((s) => s.toggleTheme);
  const sound = useStore((s) => s.sound);
  const toggleSound = useStore((s) => s.toggleSound);
  const setPlain = useStore((s) => s.setPlain);
  const click = useUiClick();

  const go = (id: Section | null) => {
    click();
    open(id);
  };

  return (
    <header className="topbar pointer-events-auto absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
        <button
          onClick={() => go(null)}
          className="font-display text-[15px] font-semibold tracking-tight text-ink"
          aria-label="Back to the desk"
        >
          Yasser Yamoun
        </button>

        <nav aria-label="Sections" className="order-3 -mx-1 flex w-full gap-1 overflow-x-auto sm:order-none sm:w-auto sm:pl-4">
          {SECTIONS.filter((id) => id !== 'mug').map((id) => (
            <button
              key={id}
              onClick={() => go(section === id ? null : id)}
              aria-current={section === id ? 'true' : undefined}
              className={`shrink-0 rounded-full px-2.5 py-1.5 text-[12.5px] transition-colors sm:px-3 sm:text-[13px] ${
                section === id ? 'bg-[var(--accent-soft)] text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {sections[id].label}
            </button>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <IconButton
            label={theme === 'night' ? 'Switch to day' : 'Switch to night'}
            onClick={() => {
              click();
              toggleTheme();
            }}
          >
            {theme === 'night' ? <Sun /> : <Moon />}
          </IconButton>

          <IconButton
            label={sound ? 'Mute interface sounds' : 'Enable interface sounds'}
            onClick={() => {
              toggleSound();
              if (!sound) click();
            }}
            active={sound}
          >
            {sound ? <SpeakerOn /> : <SpeakerOff />}
          </IconButton>

          <a
            href="../"
            className="hidden rounded-full border border-line px-3 py-1.5 text-[12.5px] text-muted transition-colors hover:border-linestrong hover:text-ink sm:block"
          >
            The Journey ↗
          </a>

          <button
            onClick={() => {
              setPlain(true);
              location.hash = 'plain';
            }}
            className="rounded-full border border-line px-3 py-1.5 text-[12.5px] text-muted transition-colors hover:border-linestrong hover:text-ink"
          >
            Plain version
          </button>
        </div>
      </div>
    </header>
  );
}

function IconButton({
  label,
  onClick,
  children,
  active,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className="grid size-8 place-items-center rounded-full border border-line text-muted transition-colors hover:border-linestrong hover:text-ink"
    >
      {children}
    </button>
  );
}

const svg = 'size-[15px]';
const Sun = () => (
  <svg className={svg} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" strokeLinecap="round" />
  </svg>
);
const Moon = () => (
  <svg className={svg} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" strokeLinejoin="round" />
  </svg>
);
const SpeakerOn = () => (
  <svg className={svg} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    <path d="M4 9h3l4-4v14l-4-4H4z" strokeLinejoin="round" />
    <path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" strokeLinecap="round" />
  </svg>
);
const SpeakerOff = () => (
  <svg className={svg} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    <path d="M4 9h3l4-4v14l-4-4H4z" strokeLinejoin="round" />
    <path d="M16.5 9.5l4 5M20.5 9.5l-4 5" strokeLinecap="round" />
  </svg>
);
