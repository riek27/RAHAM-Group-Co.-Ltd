// app/cookies/page.tsx
import type { Metadata } from 'next';
import LegalLayout, { type LegalSection } from '@/components/legal/LegalLayout';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description:
    'How RAHAM Group Co. Ltd uses cookies and similar technologies on its website.',
};

const LAST_UPDATED = 'January 2025';

const sections: LegalSection[] = [
  {
    id: 'what-are-cookies',
    title: 'What Are Cookies?',
    content: (
      <p>
        Cookies are small text files placed on your device when you visit a
        website. They help websites remember your preferences, understand how
        visitors use the site, and improve your experience. This policy
        explains which cookies we use and how you can control them.
      </p>
    ),
  },
  {
    id: 'how-we-use-cookies',
    title: 'How We Use Cookies',
    content: (
      <>
        <p>We use cookies for three purposes:</p>
        <ul>
          <li>
            <strong>Essential</strong> — to make the site work (session, admin
            login, security)
          </li>
          <li>
            <strong>Analytics</strong> — to understand which pages are popular
            and where visitors come from
          </li>
          <li>
            <strong>Preference</strong> — to remember language, layout, and
            other choices you&apos;ve made
          </li>
        </ul>
        <p>We do not use cookies for advertising or cross-site tracking.</p>
      </>
    ),
  },
  {
    id: 'types',
    title: 'Types of Cookies We Use',
    content: (
      <>
        <p>
          <strong>Session cookies</strong> — temporary, deleted when you close
          your browser.
        </p>
        <p>
          <strong>Persistent cookies</strong> — remain on your device for a set
          period (typically up to 12 months) or until you delete them.
        </p>
        <p>
          <strong>First-party cookies</strong> — set by the Site itself.
        </p>
        <p>
          <strong>Third-party cookies</strong> — set by services we use (see the
          next section).
        </p>
      </>
    ),
  },
  {
    id: 'third-party',
    title: 'Third-Party Cookies',
    content: (
      <>
        <p>Some cookies come from trusted third parties we use, including:</p>
        <ul>
          <li>
            <strong>Vercel</strong> — hosting, performance, and security
            analytics
          </li>
          <li>
            <strong>Google Fonts</strong> — font delivery (no personal data)
          </li>
          <li>
            <strong>Vercel Blob</strong> — image storage for admin uploads
          </li>
        </ul>
        <p>
          These providers may collect technical data such as your IP address
          and browser type. We do not share personal information with them for
          marketing purposes.
        </p>
      </>
    ),
  },
  {
    id: 'managing-cookies',
    title: 'Managing Your Cookies',
    content: (
      <>
        <p>
          You can control cookies through your browser settings. Most browsers
          let you:
        </p>
        <ul>
          <li>View the cookies stored on your device</li>
          <li>Delete some or all cookies</li>
          <li>Block cookies from specific sites or all sites</li>
          <li>Set your browser to alert you before accepting a cookie</li>
        </ul>
        <p>
          Blocking essential cookies may break parts of the Site, particularly
          the admin login area. Analytics cookies are optional — the Site works
          without them.
        </p>
      </>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to This Policy',
    content: (
      <p>
        We may update this Cookie Policy when we change the tools we use or the
        cookies we set. When we do, we will revise the &quot;Last updated&quot;
        date above. We encourage you to check this page occasionally.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact Us',
    content: (
      <p>
        Questions about cookies? Email{' '}
        <a href="mailto:info@rahamgroupcoltd.com">
          info@rahamgroupcoltd.com
        </a>{' '}
        or visit our <a href="/contact">Contact page</a>.
      </p>
    ),
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalLayout
      title="Cookie Policy"
      description="How RAHAM Group Co. Ltd uses cookies and similar technologies on its website."
      
      intro={
        <p>
          Cookies help us run the site smoothly and understand what&apos;s
          working. This policy tells you exactly which ones we use, why, and
          how to turn them off.
        </p>
      }
      sections={sections}
    />
  );
}