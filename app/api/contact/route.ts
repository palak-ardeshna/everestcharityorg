import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { name, email, subject, message, company } = await request.json();

    // Honeypot: real users never fill this
    if (company) return NextResponse.json({ ok: true });

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email.' }, { status: 400 });
    }

    // ── Delivery ───────────────────────────────────────────────
    // Wire up your provider here. Example with Resend:
    //
    //   const resend = new Resend(process.env.RESEND_API_KEY);
    //   await resend.emails.send({
    //     from: 'TemplateNest <hello@templatenest.io>',
    //     to: 'hello@templatenest.io',
    //     replyTo: email,
    //     subject: `[Contact] ${subject}`,
    //     text: `From: ${name} <${email}>\n\n${message}`,
    //   });
    //
    // Until a key is configured we log so the form works end-to-end in dev.
    if (process.env.RESEND_API_KEY) {
      // TODO: integrate Resend / your provider of choice
    } else {
      console.log('[contact] new message', { name, email, subject });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Could not send message. Please try again.' }, { status: 500 });
  }
}
