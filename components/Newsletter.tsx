'use client';

import { useState } from 'react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  return (
    <section className="container-tn py-14">
      <div className="rounded-2xl bg-brand px-6 py-12 text-center text-white sm:px-12">
        <h2 className="text-2xl text-white sm:text-3xl">Get new templates every week</h2>
        <p className="mx-auto mt-2 max-w-xl text-white/80">
          Join the newsletter for fresh templates, free tools, and productivity tips. No spam, unsubscribe anytime.
        </p>
        {done ? (
          <p className="mt-6 font-medium text-white">Thanks for subscribing! Check your inbox to confirm. 🎉</p>
        ) : (
          <form
            className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              if (email.includes('@')) setDone(true);
            }}
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full rounded-lg border-0 px-4 py-3 text-ink focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button type="submit" className="btn bg-white font-semibold text-brand hover:bg-white/90">
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
