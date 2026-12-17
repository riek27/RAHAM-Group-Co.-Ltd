// app/admin/projects/page.tsx
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { getProjectsContent } from '@/lib/projects';
import ProjectsEditor from '@/components/admin/projects/ProjectsEditor';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Projects Editor · RAHAM Admin',
  robots: { index: false, follow: false },
};

export default async function AdminProjectsPage() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;
  if (!session) redirect('/admin/login?next=/admin/projects');

  const content = await getProjectsContent();
  return <ProjectsEditor initial={content} />;
}