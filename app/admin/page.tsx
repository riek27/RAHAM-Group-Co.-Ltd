// app/admin/page.tsx
// Smart gate: signed in → /admin/dashboard · signed out → /admin/login
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function AdminIndexPage() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;

  if (session) redirect('/admin/dashboard');
  redirect('/admin/login');
}