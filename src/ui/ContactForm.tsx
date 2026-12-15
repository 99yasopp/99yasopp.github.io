import type { FormEvent } from 'react';
import { contact, person } from '../content';
import { Magnetic } from './Magnetic';

export function ContactForm() {
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    const subject = encodeURIComponent(`Portfolio enquiry — ${name || 'hello'}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}${email ? ` (${email})` : ''}`);
    window.location.href = `mailto:${person.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={onSubmit} className="mt-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="kicker">Name</span>
          <input
            name="name"
            required
            autoComplete="name"
            className="field"
            placeholder={contact.form.name}
          />
        </label>
        <label className="block">
          <span className="kicker">Email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="field"
            placeholder={contact.form.email}
          />
        </label>
      </div>

      <label className="mt-6 block">
        <span className="kicker">Message</span>
        <textarea
          name="message"
          required
          rows={4}
          className="field resize-none"
          placeholder={contact.form.message}
        />
      </label>

      <div className="mt-7 flex flex-wrap items-center gap-5">
        <Magnetic>
          <button type="submit" className="btn btn-primary">
            {contact.form.submit}
            <span aria-hidden="true">→</span>
          </button>
        </Magnetic>
        <p className="max-w-[16rem] text-xs leading-relaxed text-[var(--muted)]">
          {contact.form.note}
        </p>
      </div>
    </form>
  );
}
