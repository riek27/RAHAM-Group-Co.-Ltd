'use client';
// components/admin/LogoutButton.tsx
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LogoutButton({ className }: { className?: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(false);

  async function onClick() {
    setBusy(true);
    setErr(false);
    try {
      const res = await fetch('/api/auth/logout', { method: 'POST' });
      if (!res.ok) throw new Error('logout failed');
      router.replace('/admin/login');
      router.refresh();
    } catch {
      setErr(true);
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={onClick}
        disabled={busy}
        className={className}
        aria-label="Sign out"
      >
        <svg
          width="15" height="15" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth={1.8}
          strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
        >
          <path d="M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3" />
          <path d="m16 17 5-5-5-5" />
          <path d="M21 12H9" />
        </svg>
        {busy ? 'Signing out…' : 'Sign out'}
      </button>
      {err && (
        <span role="alert" style={{ color: '#ff9b9d', fontSize: 12, marginLeft: 8 }}>
          Sign-out failed — try again.
        </span>
      )}
    </>
  );
}