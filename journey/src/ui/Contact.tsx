import { useState } from 'react';
import { person } from '../content';

export function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="mt-4 space-y-2.5"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const name = String(data.get('name') || '');
        const email = String(data.get('email') || '');
        const message = String(data.get('message') || '');
        const subject = encodeURIComponent(`Hello from ${name || 'your site'}`);
        const body = encodeURIComponent(`${message}\n\n— ${name}${email ? ` (${email})` : ''}`);
        window.location.href = `mailto:${person.email}?subject=${subject}&body=${body}`;
        setSent(true);
      }}
    >
      <div className="grid grid-cols-2 gap-2">
        <label className="block">
          <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Name</span>
          <input className="field" name="name" autoComplete="name" required />
        </label>
        <label className="block">
          <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Email</span>
          <input className="field" name="email" type="email" autoComplete="email" />
        </label>
      </div>
      <label className="block">
        <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Message</span>
        <textarea className="field min-h-[76px] resize-y" name="message" required />
      </label>
      <div className="flex items-center gap-2">
        <button type="submit" className="btn btn-solid">
          Send by email
        </button>
        <span className="font-mono text-[10px] text-muted">
          {sent ? 'Your mail app should open.' : 'Opens your mail app. No backend.'}
        </span>
      </div>
    </form>
  );
}
