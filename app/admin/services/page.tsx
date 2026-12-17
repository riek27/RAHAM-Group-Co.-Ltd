// app/admin/services/page.tsx
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { getServicesContent } from '@/lib/services';
import ServicesEditor from '@/components/admin/services/ServicesEditor';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Services Editor · RAHAM Admin',
  robots: { index: false, follow: false },
};

export default async function AdminServicesPage() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;
  if (!session) redirect('/admin/login?next=/admin/services');

  const content = await getServicesContent();
  return <ServicesEditor initial={content} />;
}