import type { Metadata } from 'next';
import { LegalLayout } from '@/components/LegalLayout';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'How TemplateNest uses cookies, including analytics and advertising cookies, and how to manage them.',
  alternates: { canonical: '/cookie-policy' },
};

export default function CookiePolicy() {
  return (
    <LegalLayout title="Cookie Policy" href="/cookie-policy" updated="June 22, 2026">
      <p>
        This Cookie Policy explains how {site.name} uses cookies and similar technologies on {site.domain}.
      </p>

      <h2>What are cookies?</h2>
      <p>
        Cookies are small text files stored on your device when you visit a website. They help the site function,
        remember preferences, and measure performance.
      </p>

      <h2>Types of cookies we use</h2>
      <ul>
        <li><strong>Essential cookies:</strong> required for the Site to function properly.</li>
        <li><strong>Analytics cookies:</strong> help us understand how visitors use the Site so we can improve it.</li>
        <li>
          <strong>Advertising cookies:</strong> third-party vendors, including <strong>Google AdSense</strong>, may
          set cookies to serve ads based on your visits to this and other sites. This includes Google’s DART cookie.
        </li>
      </ul>

      <h2>Managing cookies</h2>
      <p>
        You can control or delete cookies through your browser settings. You can opt out of personalized Google
        advertising at <a href="https://www.google.com/settings/ads">Google Ads Settings</a> and out of third-party
        vendor cookies at <a href="https://www.aboutads.info">aboutads.info</a>. Disabling some cookies may affect
        how the Site works.
      </p>

      <h2>Contact</h2>
      <p>Questions about cookies? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </LegalLayout>
  );
}
