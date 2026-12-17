// app/admin/about/page.tsx
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { getAboutContent } from '@/lib/about';
import AboutEditor from '@/components/admin/about/AboutEditor';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'About Page Editor · RAHAM Admin',
  robots: { index: false, follow: false },
};

export default async function AdminAboutPage() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;
  if (!session) redirect('/admin/login');

  const content = await getAboutContent();
  return <AboutEditor initial={content} />;
}