// app/admin/alubol/page.tsx
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { getAlubolContent } from '@/lib/alubol';
import AlubolEditor from '@/components/admin/alubol/AlubolEditor';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Alubol Mining Editor · RAHAM Admin',
  robots: { index: false, follow: false },
};

export default async function AdminAlubolPage() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;
  if (!session) redirect('/admin/login?next=/admin/alubol');

  const content = await getAlubolContent();
  return <AlubolEditor initial={content} />;
}