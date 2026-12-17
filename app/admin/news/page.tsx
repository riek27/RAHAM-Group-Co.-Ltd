// app/admin/news/page.tsx
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { getNewsContent } from '@/lib/news';
import NewsEditor from '@/components/admin/news/NewsEditor';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'News Editor · RAHAM Admin',
  robots: { index: false, follow: false },
};

export default async function AdminNewsPage() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;
  if (!session) redirect('/admin/login?next=/admin/news');

  const content = await getNewsContent();
  return <NewsEditor initial={content} />;
}