// app/admin/rabbai/page.tsx
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { getRabbaiContent } from '@/lib/rabbai';
import RabbaiEditor from '@/components/admin/rabbai/RabbaiEditor';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Rabbai Agro Editor · RAHAM Admin',
  robots: { index: false, follow: false },
};

export default async function AdminRabbaiPage() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;
  if (!session) redirect('/admin/login?next=/admin/rabbai');

  const content = await getRabbaiContent();
  return <RabbaiEditor initial={content} />;
}