// app/admin/login/page.tsx
import type { Metadata } from 'next';
import AdminLogin from '@/components/admin/login/AdminLogin';

export const metadata: Metadata = {
  title: 'Sign in · RAHAM Group Admin',
  description: 'Secure access to the RAHAM Group admin console.',
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return <AdminLogin />;
}