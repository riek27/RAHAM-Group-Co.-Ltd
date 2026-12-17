// components/legal/LegalLayout.tsx
import type { ReactNode } from 'react';
import Link from 'next/link';

export type LegalSection = {
  id: string;
  title: string;
  content: ReactNode;
};

export default function LegalLayout({
  title,
  description,
  lastUpdated = 'December 2026',
  intro,
  sections,
}: {
  title: string;
  description: string;
  /** Defaults to "December 2026" if not provided. */
  lastUpdated?: string;
  intro?: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <article className="bg-white">
      {/* Hero */}
      <header className="relative bg-primary text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/90"
          aria-hidden="true"
        />
        <div
          className="absolute -top-24 -right-24 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
          aria-hidden="true"
        />
        <div className="relative max-w-4xl mx-auto px-6 py-20 md:py-24">
          <p className="text-xs uppercase tracking-[0.3em] text-secondary font-semibold mb-3">
            Legal
          </p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            {title}
          </h1>
          <p className="text-white/70 text-base md:text-lg max-w-2xl leading-relaxed">
            {description}
          </p>
          <p className="text-white/50 text-xs mt-6">
            Last updated: {lastUpdated}
          </p>
        </div>
      </header>

      {/* Body */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        {intro && (
          <div className="text-gray-600 text-base leading-relaxed mb-10 pb-10 border-b border-gray-100">
            {intro}
          </div>
        )}

        {/* Table of contents */}
        <nav
          aria-label="Table of contents"
          className="mb-12 p-6 rounded-2xl bg-warm border border-gray-100"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-4">
            On this page
          </p>
          <ol className="space-y-2 text-sm">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="text-gray-600 hover:text-primary transition-colors"
                >
                  <span className="text-secondary font-bold mr-2">
                    {String(i + 1).padStart(2, '0')}.
                  </span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Sections */}
        <div className="space-y-12">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-4 flex items-baseline gap-3">
                <span className="text-secondary text-xl md:text-2xl">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {s.title}
              </h2>
              <div className="text-gray-600 leading-relaxed space-y-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1.5 [&_a]:text-primary [&_a]:underline [&_a:hover]:text-secondary [&_strong]:text-primary">
                {s.content}
              </div>
            </section>
          ))}
        </div>

        {/* Contact footer */}
        <div className="mt-16 p-8 rounded-2xl bg-primary text-white">
          <h3 className="font-heading text-xl font-bold mb-2">
            Questions about this policy?
          </h3>
          <p className="text-white/70 text-sm mb-4">
            We&apos;re happy to clarify anything here.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:info@rahamgroupcoltd.com"
              className="inline-flex items-center gap-2 bg-secondary text-primary text-sm font-bold px-5 py-2.5 rounded-xl hover:bg-secondaryDark transition"
            >
              <i className="fas fa-envelope" aria-hidden="true" /> Email us
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-white/20 text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:bg-white/10 transition"
            >
              <i className="fas fa-headset" aria-hidden="true" /> Contact page
            </Link>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-8 text-center">
          This document is provided for transparency. For legal advice specific
          to your situation, consult a qualified professional.
        </p>
      </div>
    </article>
  );
}