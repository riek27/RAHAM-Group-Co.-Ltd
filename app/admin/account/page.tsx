// app/admin/account/page.tsx
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { getCredentialSource, getPasswordUpdatedAt } from '@/lib/credentials';
import PasswordCard from '@/components/admin/account/PasswordCard';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Account · RAHAM Admin', robots: { index: false, follow: false } };

export default async function AdminAccountPage() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;
  if (!session) redirect('/admin/login?next=/admin/account');

  const expiresStr = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(session.exp * 1000));
  const hoursLeft = Math.max(0, Math.round((session.exp * 1000 - Date.now()) / 3600000));
  const source = await getCredentialSource();
  const changedAt = await getPasswordUpdatedAt();

  const rows = [
    { label: 'Signed in as', value: session.u },
    { label: 'Display name', value: session.n },
    { label: 'Role', value: session.r === 'superadmin' ? 'Superadmin' : session.r },
    { label: 'Session expires', value: `${expiresStr} · ${hoursLeft >= 1 ? `≈ ${hoursLeft}h left` : 'under 1h left'}` },
    { label: 'Credential source', value: source },
    ...(changedAt ? [{ label: 'Password last changed', value: new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(changedAt)) }] : []),
    { label: 'Session storage', value: 'httpOnly · SameSite=Lax cookie (rg_admin_session)' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400">Account</p>
        <h1 className="text-xl font-bold text-primary">Administrator account</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="mb-4 flex items-center gap-2.5 text-lg font-bold text-primary">
            <i className="fas fa-id-badge text-secondaryDark" aria-hidden="true" /> Session details
          </h2>
          <dl className="divide-y divide-gray-100">
            {rows.map((r) => (
              <div key={r.label} className="flex items-start justify-between gap-4 py-3">
                <dt className="text-xs font-bold uppercase tracking-wider text-gray-400">{r.label}</dt>
                <dd className="text-right text-sm font-semibold text-gray-700">{r.value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="mb-4 flex items-center gap-2.5 text-lg font-bold text-primary">
            <i className="fas fa-shield-halved text-secondaryDark" aria-hidden="true" /> Security posture
          </h2>
          <ul className="space-y-3">
            {[
              'Passwords are verified server-side with constant-time comparison and never reach the browser.',
              'Dashboard password changes are stored as salted scrypt hashes — never in plain text.',
              'Five failed sign-ins lock the IP for 60 seconds; password changes are throttled to five attempts per 10 minutes.',
              'Every /admin route is verified by the proxy before it renders.',
              'Uploads are session-gated, type-checked and capped at 15 MB per file.',
            ].map((t, i) => (
              <li key={i} className="flex gap-3 text-sm text-gray-600">
                <i className="fas fa-check-circle mt-0.5 text-emerald-500" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
          <p className="mt-5 rounded-xl bg-gray-50 px-4 py-3 text-xs text-gray-500">
            A password set here overrides <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono">ADMIN_PASSWORD</code> from{' '}
            <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono">.env.local</code>. Use <strong>Logout</strong> in the sidebar to end this session.
          </p>
        </section>
        <PasswordCard />
      </div>
    </div>
  );
}