// app/admin/settings/page.tsx
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { getSiteSettings } from '@/lib/settings';
import SettingsEditor from '@/components/admin/settings/SettingsEditor';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Site Settings · RAHAM Admin',
  robots: { index: false, follow: false },
};

export default async function AdminSettingsPage() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;
  if (!session) redirect('/admin/login?next=/admin/settings');

  const content = await getSiteSettings();
  return <SettingsEditor initial={content} />;
}