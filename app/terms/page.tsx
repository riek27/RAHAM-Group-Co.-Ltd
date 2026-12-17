// app/terms/page.tsx
import type { Metadata } from 'next';
import LegalLayout, { type LegalSection } from '@/components/legal/LegalLayout';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'The terms that govern your use of the RAHAM Group Co. Ltd website.',
};

const LAST_UPDATED = 'January 2025';

const sections: LegalSection[] = [
  {
    id: 'acceptance',
    title: 'Acceptance of Terms',
    content: (
      <p>
        By accessing or using <strong>rahamgroupcoltd.com</strong> (the
        &quot;Site&quot;), you agree to be bound by these Terms of Service. If
        you do not agree, please do not use the Site. If you use the Site on
        behalf of an organisation, you confirm you are authorised to accept
        these Terms on its behalf.
      </p>
    ),
  },
  {
    id: 'use-of-site',
    title: 'Use of the Website',
    content: (
      <>
        <p>
          You may use the Site for lawful, business, and informational purposes
          only. You agree not to:
        </p>
        <ul>
          <li>Copy, scrape, or republish Site content without permission</li>
          <li>Interfere with the Site&apos;s security or availability</li>
          <li>Upload malware or attempt unauthorised access</li>
          <li>Use the Site to send spam or misleading communications</li>
          <li>Violate any applicable law or third-party right</li>
        </ul>
      </>
    ),
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual Property',
    content: (
      <p>
        All content on the Site — text, images, logos, graphics, and code — is
        owned by RAHAM Group Co. Ltd or its licensors and is protected by
        copyright and trademark law. You may not reproduce, distribute, or
        create derivative works without our prior written consent. The RAHAM
        name and subsidiary marks are our trademarks.
      </p>
    ),
  },
  {
    id: 'user-content',
    title: 'User-Submitted Content',
    content: (
      <p>
        When you submit content through contact forms, quote requests, or email,
        you confirm that the information is accurate and that you have the
        right to share it. You grant us a non-exclusive, royalty-free licence to
        use that content solely to respond to your enquiry and deliver the
        services you requested.
      </p>
    ),
  },
  {
    id: 'third-party-links',
    title: 'Third-Party Links',
    content: (
      <p>
        The Site may link to external websites we do not control. We provide
        those links for convenience only and are not responsible for their
        content, security, or privacy practices. Accessing third-party sites is
        at your own risk.
      </p>
    ),
  },
  {
    id: 'disclaimers',
    title: 'Disclaimers',
    content: (
      <p>
        The Site and its content are provided &quot;as is&quot; and &quot;as
        available&quot;. We make no warranties, express or implied, regarding
        accuracy, completeness, or fitness for a particular purpose. Project
        descriptions, timelines, and specifications on the Site are indicative
        and may change; binding terms for any engagement are set out in a
        separate written contract.
      </p>
    ),
  },
  {
    id: 'limitation-of-liability',
    title: 'Limitation of Liability',
    content: (
      <p>
        To the fullest extent permitted by law, RAHAM Group Co. Ltd and its
        directors, employees, and affiliates are not liable for any indirect,
        incidental, or consequential damages arising from your use of the Site
        — including lost profits, lost data, or business interruption — even if
        we have been advised of the possibility of such damages. Our total
        liability arising out of or relating to the Site is limited to{' '}
        <strong>USD 100</strong>.
      </p>
    ),
  },
  {
    id: 'indemnification',
    title: 'Indemnification',
    content: (
      <p>
        You agree to indemnify and hold harmless RAHAM Group Co. Ltd, its
        subsidiaries, and their respective officers, directors, and employees
        from any claim, loss, or expense (including reasonable legal fees)
        arising from your breach of these Terms or misuse of the Site.
      </p>
    ),
  },
  {
    id: 'governing-law',
    title: 'Governing Law',
    content: (
      <p>
        These Terms are governed by the laws of the Republic of South Sudan,
        without regard to conflict-of-law principles. Any dispute arising from
        these Terms or the Site will be resolved in the courts of Juba, South
        Sudan, unless a separate written agreement specifies otherwise.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to These Terms',
    content: (
      <p>
        We may update these Terms from time to time. When we do, we will revise
        the &quot;Last updated&quot; date above. Continued use of the Site after
        changes take effect constitutes acceptance of the revised Terms.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact Us',
    content: (
      <p>
        Questions about these Terms? Write to{' '}
        <a href="mailto:info@rahamgroupcoltd.com">
          info@rahamgroupcoltd.com
        </a>{' '}
        or visit our <a href="/contact">Contact page</a>.
      </p>
    ),
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalLayout
      title="Terms of Service"
      description="The terms that govern your use of the RAHAM Group Co. Ltd website."
      
      intro={
        <p>
          We&apos;ve kept these Terms short and readable. They explain what you
          can expect from us, what we expect from you, and how we handle
          disputes.
        </p>
      }
      sections={sections}
    />
  );
}