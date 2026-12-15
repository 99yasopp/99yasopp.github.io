import { hero } from '../../content';
import { scrollToId } from '../../lib/scroll';

export function Hero() {
  return (
    <section id="hero" className="section">
      <div className="shell flex min-h-[60svh] flex-col justify-end pb-12 pt-[30vh] lg:min-h-0 lg:justify-center lg:pb-0 lg:pt-0">
        <div className="max-w-[42rem]">
          <p className="kicker" data-fade>
            {hero.kicker}
          </p>
          <h1 className="h1 mt-5">
            <span className="mask">
              <span>Yasser El</span>
            </span>
            <span className="mask">
              <span>Mahdi Yamoun</span>
            </span>
          </h1>
          <p className="mt-6 text-lg font-medium text-[var(--ink)]" data-fade>
            {hero.role}
          </p>
          <p className="mt-3 max-w-[34rem] text-[1.02rem] leading-relaxed text-[var(--ink-soft)]" data-fade>
            {hero.tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3" data-fade>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => scrollToId('projects')}
            >
              {hero.primary.label}
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => scrollToId('contact')}
            >
              {hero.secondary.label}
            </button>
          </div>
        </div>

        <p
          className="mt-12 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-[var(--muted)]"
          data-fade
        >
          {hero.hint}
        </p>
      </div>
    </section>
  );
}
