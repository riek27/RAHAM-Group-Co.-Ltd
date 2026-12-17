// app/admin/ayiikos/page.tsx
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { getAyiikosContent } from '@/lib/ayiikos';
import AyiikosEditor from '@/components/admin/ayiikos/AyiikosEditor';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Ayiikos Engineering Editor · RAHAM Admin',
  robots: { index: false, follow: false },
};

export default async function AdminAyiikosPage() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;
  if (!session) redirect('/admin/login');

  const content = await getAyiikosContent();
  return <AyiikosEditor initial={content} />;
}