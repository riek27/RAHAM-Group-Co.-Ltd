// app/admin/contact/page.tsx
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { getContactContent } from '@/lib/contact';
import ContactEditor from '@/components/admin/contact/ContactEditor';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Contact Editor · RAHAM Admin',
  robots: { index: false, follow: false },
};

export default async function AdminContactPage() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;
  if (!session) redirect('/admin/login?next=/admin/contact');

  const content = await getContactContent();
  return <ContactEditor initial={content} />;
}