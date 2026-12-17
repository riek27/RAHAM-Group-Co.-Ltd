// app/admin/homepage/page.tsx
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { getHomeContent } from '@/lib/content';
import HomepageEditor from '@/components/admin/homepage/HomepageEditor';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Homepage Editor · RAHAM Admin',
  robots: { index: false, follow: false },
};

export default async function AdminHomepagePage() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;
  if (!session) redirect('/admin/login');

  const content = await getHomeContent();
  return <HomepageEditor initial={content} />;
}