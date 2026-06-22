'use client';

import { useState } from 'react';

type State = 'idle' | 'sending' | 'success' | 'error';
const field = 'w-full rounded-lg border border-line px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand/30';

// Web3Forms access key — get a free one at https://web3forms.com (it's safe to expose publicly).
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || '';

export function ContactForm() {
  const [state, setState] = useState<State>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (data.company) return; // honeypot — bot filled hidden field
    setState('sending');
    setError('');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: data.name,
          email: data.email,
          subject: `[Contact] ${data.subject}`,
          message: data.message,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message || 'Something went wrong');
      setState('success');
      form.reset();
    } catch (err) {
      setState('error');
      setError(err instanceof Error ? err.message : 'Something went wrong');
    }
  }

  if (state === 'success') {
    return (
      <div className="rounded-card border border-accent bg-accent-light p-8 text-center">
        <p className="text-2xl">✅</p>
        <h2 className="mt-2 text-xl">Message sent!</h2>
        <p className="mt-2 text-muted">Thanks for reaching out. We’ll get back to you within 1–2 business days.</p>
        <button className="btn-ghost mt-4" onClick={() => setState('idle')}>Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-card border border-line p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" required placeholder="Your name" className={field} />
        <input name="email" type="email" required placeholder="your@email.com" className={field} />
      </div>
      <input name="subject" required placeholder="Subject" className={field} />
      <textarea name="message" required placeholder="How can we help?" className={`${field} h-36`} />
      {/* Honeypot: hidden from humans, bots fill it */}
      <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {state === 'error' && <p className="text-sm text-red-600">⚠ {error}</p>}
      <button type="submit" disabled={state === 'sending'} className="btn-primary w-full">
        {state === 'sending' ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  );
}
