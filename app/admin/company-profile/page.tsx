// app/admin/company-profile/page.tsx
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { getCompanyProfileContent } from '@/lib/company-profile';
import CompanyProfileEditor from '@/components/admin/company-profile/CompanyProfileEditor';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Company Profile Editor · RAHAM Admin',
  robots: { index: false, follow: false },
};

export default async function AdminCompanyProfilePage() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;
  if (!session) redirect('/admin/login?next=/admin/company-profile');

  const content = await getCompanyProfileContent();
  return <CompanyProfileEditor initial={content} />;
}