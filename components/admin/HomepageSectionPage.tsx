// components/admin/HomepageSectionPage.tsx
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { getHomeContent } from '@/lib/content';
import HomepageEditor from '@/components/admin/homepage/HomepageEditor';

export default async function HomepageSectionPage({ section, title }: { section: string; title: string }) {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;
  if (!session) redirect('/admin/login');
  const content = await getHomeContent();
  return <HomepageEditor initial={content} initialSection={section} title={title} />;
}