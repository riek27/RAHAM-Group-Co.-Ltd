// app/admin/mocha/page.tsx
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { getMochaContent } from '@/lib/mocha';
import MochaEditor from '@/components/admin/mocha/MochaEditor';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Mocha Enterprises Editor · RAHAM Admin',
  robots: { index: false, follow: false },
};

export default async function AdminMochaPage() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;
  if (!session) redirect('/admin/login');

  const content = await getMochaContent();
  return <MochaEditor initial={content} />;
}