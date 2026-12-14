import { chapters, otherSite, person } from '../content';
import { chapterFor, jumpToChapter } from '../lib/scroll';
import { useStore } from '../store';

const shortTitle = (kicker: string) => kicker.split('—')[1]?.trim() ?? kicker;

export function Hud() {
  const theme = useStore((s) => s.theme);
  const toggleTheme = useStore((s) => s.toggleTheme);
  const sound = useStore((s) => s.sound);
  const setSound = useStore((s) => s.setSound);
  const progress = useStore((s) => s.progress);
  const active = chapterFor(progress);

  return (
    <>
      <header className="hud-top pointer-events-none fixed inset-x-0 top-0 z-40">
        <div className="flex items-center gap-3 px-4 py-3 sm:px-6">
          <button
            onClick={() => jumpToChapter(0)}
            className="pointer-events-auto font-grotesk text-[14px] font-semibold tracking-tight"
            aria-label="Back to the start of the journey"
          >
            {person.firstName} Yamoun
          </button>
          <span className="hidden font-mono text-[11px] text-muted md:block">
            — {chapters[active ?? 0].kicker}
          </span>

          <div className="pointer-events-auto ml-auto flex items-center gap-1.5">
            <button
              onClick={(e) => toggleTheme({ x: e.clientX, y: e.clientY })}
              aria-label={theme === 'city' ? 'Switch to natural terrain (T)' : 'Switch to neo city (T)'}
              className="icon-btn"
              title="Theme (T)"
            >
              {theme === 'city' ? <Sun /> : <Moon />}
            </button>
            <button
              onClick={() => setSound(!sound)}
              aria-label={sound ? 'Mute ambience' : 'Enable ambience'}
              aria-pressed={sound}
              className="icon-btn"
              title="Ambience (off by default)"
            >
              {sound ? <SpeakerOn /> : <SpeakerOff />}
            </button>
            <a
              href="#plain"
              className="pointer-events-auto rounded-full border border-line bg-[color-mix(in_oklab,var(--panel)_55%,transparent)] px-3 py-1.5 text-[12px] text-muted transition-colors hover:border-linestrong hover:text-ink"
            >
              Plain version
            </a>
          </div>
        </div>
      </header>

      <nav
        aria-label="Chapters"
        className="hud-bottom pointer-events-none fixed inset-x-0 bottom-0 z-40"
      >
        <div className="mx-auto max-w-[1100px] px-4 pb-4 sm:px-6 sm:pb-6">
          <div className="rail pointer-events-auto" aria-hidden="true">
            <div className="rail-fill h-full" style={{ transform: `scaleX(${Math.max(0.01, progress)})` }} />
          </div>

          <div className="mt-3 flex items-end justify-between gap-1">
            {chapters.map((chapter, i) => {
              const current = active === i;
              return (
                <button
                  key={chapter.id}
                  onClick={() => jumpToChapter(i)}
                  aria-current={current ? 'true' : undefined}
                  className={`pointer-events-auto flex flex-col items-start gap-0.5 rounded-md px-1 py-1 text-left transition-opacity duration-300 ${
                    current ? 'opacity-100' : 'opacity-55 hover:opacity-95'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] tracking-[0.12em] ${
                      current ? 'text-accent' : 'text-muted'
                    }`}
                  >
                    0{i}
                  </span>
                  <span className="hidden text-[12px] leading-tight sm:block">
                    {shortTitle(chapter.kicker)}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-muted">
            <span className="hidden sm:block">↑ ↓ to move · T to switch world</span>
            <a href={`${otherSite.href}`} className="pointer-events-auto hover:text-ink">
              {otherSite.label} ↗
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}

const svg = 'size-[15px]';
const Sun = () => (
  <svg className={svg} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path
      d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"
      strokeLinecap="round"
    />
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
