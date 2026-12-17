// app/admin/dashboard/page.tsx
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Dashboard · RAHAM Admin',
  robots: { index: false, follow: false },
};

const CONTENT_SECTIONS = [
  { href: '/admin/homepage',     icon: 'fas fa-home',           title: 'Homepage',     desc: 'Hero, highlights & page sections' },
  { href: '/admin/about',        icon: 'fas fa-info-circle',    title: 'About Us',     desc: 'Company story, mission & vision' },
  { href: '/admin/leadership',   icon: 'fas fa-users',          title: 'Leadership',   desc: 'Board & management profiles' },
  { href: '/admin/subsidiaries', icon: 'fas fa-building',       title: 'Subsidiaries', desc: 'Ayiikos, Hiba, Mocha, Rabbai & Alubol' },
  { href: '/admin/services',     icon: 'fas fa-concierge-bell', title: 'Services',     desc: 'What the group offers' },
  { href: '/admin/projects',     icon: 'fas fa-folder-open',    title: 'Projects',     desc: 'Portfolio & project gallery' },
  { href: '/admin/news',         icon: 'fas fa-newspaper',      title: 'News',         desc: 'Articles & announcements' },
  { href: '/admin/contact',      icon: 'fas fa-envelope',       title: 'Contact',      desc: 'Offices, phones & inquiry details' },
];

const ACCOUNT_SECTIONS = [
  { href: '/admin/account',  icon: 'fas fa-user-shield', title: 'Account',  desc: 'Administrator profile & access' },
  { href: '/admin/settings', icon: 'fas fa-cog',         title: 'Settings', desc: 'Site-wide settings & SEO' },
];

const SECURITY = [
  { title: 'HMAC-signed session',  desc: 'SHA-256 sealed token, verified on every request.' },
  { title: 'HttpOnly cookie',      desc: 'Invisible to scripts, scoped to this site.' },
  { title: 'Brute-force lockout',  desc: '5 failed attempts trigger a 60-second lock per IP.' },
  { title: 'Proxy edge gate',      desc: 'Every /admin route is checked before it renders.' },
];

export default async function AdminDashboardPage() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;
  if (!session) redirect('/admin/login');

  const expiresStr = new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(session.exp * 1000));

  const hoursLeft = Math.max(
    0,
    Math.round((session.exp * 1000 - Date.now()) / 3_600_000)
  );
  const remaining =
    hoursLeft >= 48
      ? `≈ ${Math.round(hoursLeft / 24)} days remaining`
      : hoursLeft >= 1
        ? `≈ ${hoursLeft}h remaining`
        : 'Expires within the hour';

  const today = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  const roleLabel = session.r === 'superadmin' ? 'Superadmin' : session.r;

  return (
    <div className="space-y-8">
      {/* ── Header ── */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-widest text-gray-400">
            RAHAM Admin · Overview
          </p>
          <h1
            className="mt-1 text-4xl font-semibold text-primary"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Welcome back, {session.n}.
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {today} · Your session is verified and encrypted.
          </p>
        </div>
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-primary shadow-sm transition-colors hover:bg-primary hover:text-white"
        >
          <i className="fas fa-external-link-alt" aria-hidden="true" />
          View live site
        </Link>
      </div>

      {/* ── Session stats ── */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400">
            Session status
          </p>
          <p className="mt-2 flex items-center gap-2 text-lg font-bold text-primary">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            Active
          </p>
          <p className="mt-1 text-xs text-gray-500">Verified at the edge on this request</p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400">
            Signed in as
          </p>
          <p className="mt-2 text-lg font-bold text-primary">{session.u}</p>
          <p className="mt-1 text-xs text-gray-500">Primary administrator account</p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400">
            Access level
          </p>
          <p className="mt-2 text-lg font-bold text-primary">{roleLabel}</p>
          <p className="mt-1 text-xs text-gray-500">Full console privileges</p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400">
            Session expires
          </p>
          <p className="mt-2 text-base font-bold text-primary">{expiresStr}</p>
          <p className="mt-1 text-xs text-gray-500">{remaining}</p>
        </div>
      </div>

      {/* ── Manage content ── */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-primary">Manage content</h2>
          <p className="text-xs text-gray-400">{CONTENT_SECTIONS.length} sections</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {CONTENT_SECTIONS.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-secondary hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-primary transition-colors group-hover:bg-secondary">
                  <i className={`${s.icon} text-lg`} aria-hidden="true" />
                </span>
                <i
                  className="fas fa-arrow-right text-sm text-gray-300 transition-all group-hover:translate-x-0.5 group-hover:text-secondary"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-4 text-sm font-bold text-primary">{s.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-gray-500">{s.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Account + security ── */}
      <div className="grid gap-4 lg:grid-cols-3">
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-primary">Account</h2>
          {ACCOUNT_SECTIONS.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group block rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-secondary hover:shadow-md"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gray-100 text-primary transition-colors group-hover:bg-secondary">
                  <i className={`${s.icon} text-lg`} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-primary">{s.title}</p>
                  <p className="mt-0.5 text-xs text-gray-500">{s.desc}</p>
                </div>
                <i
                  className="fas fa-arrow-right ml-auto text-sm text-gray-300 transition-all group-hover:translate-x-0.5 group-hover:text-secondary"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </section>

        <section className="rounded-2xl bg-primary p-6 text-white shadow-sm lg:col-span-2">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-secondary">
              <i className="fas fa-shield-alt" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-bold">Security posture</h2>
              <p className="text-xs text-white/60">Active protections on this console</p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {SECURITY.map((item) => (
              <div key={item.title} className="flex gap-3">
                <i className="fas fa-check-circle mt-0.5 text-secondary" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-white/60">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-2 rounded-xl bg-white/5 px-4 py-3 text-xs text-white/70">
            <i className="fas fa-clock text-secondary" aria-hidden="true" />
            Session expires {expiresStr} · {remaining}
          </div>
        </section>
      </div>

      <p className="text-center text-xs text-gray-400">
        RAHAM Group Co. Ltd · Admin Console · Building Tomorrow, Together.
      </p>
    </div>
  );
}