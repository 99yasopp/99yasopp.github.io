import { contact, otherSite } from '../../content';
import { ContactForm } from '../ContactForm';

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="shell">
        <div className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="readable lg:col-span-6">
            <p className="kicker" data-fade>
              {contact.kicker}
            </p>
            <h2 className="h2 mt-3">
              <span className="mask">
                <span>{contact.heading}</span>
              </span>
            </h2>
            <p className="mt-4 max-w-[30rem] text-[1rem] leading-relaxed text-[var(--ink-soft)]" data-fade>
              {contact.lede}
            </p>

            <div className="mt-5 flex flex-col gap-1.5" data-fade>
              {contact.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group inline-flex w-fit items-center gap-3 text-[0.98rem]"
                  {...(link.href.startsWith('http')
                    ? { target: '_blank', rel: 'noreferrer noopener' }
                    : {})}
                >
                  <span className="w-14 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                    {link.kind}
                  </span>
                  <span className="text-[var(--ink)] underline-offset-4 group-hover:text-[var(--accent)] group-hover:underline">
                    {link.label}
                  </span>
                </a>
              ))}
            </div>

            <ContactForm />

            <a
              className="mt-9 inline-flex items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
              href={otherSite.href}
            >
              {otherSite.label} — {otherSite.name} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
