'use client';
// components/admin/account/PasswordCard.tsx
import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/navigation';

type Status = 'idle' | 'saving' | 'done';

export default function PasswordCard() {
  const router = useRouter();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState<{ c: boolean; n: boolean; f: boolean }>({ c: false, n: false, f: false });
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  const checks = useMemo(() => [
    { label: 'At least 10 characters', ok: next.length >= 10 },
    { label: 'Lowercase & uppercase letters', ok: /[a-z]/.test(next) && /[A-Z]/.test(next) },
    { label: 'At least one number', ok: /\d/.test(next) },
    { label: 'A symbol (recommended)', ok: /[^A-Za-z0-9]/.test(next) },
  ], [next]);

  const score = checks.filter((c) => c.ok).length;
  const strength = next.length === 0 ? 0 : Math.max(1, score);
  const strengthLabel = ['—', 'Weak', 'Fair', 'Good', 'Strong'][strength];
  const strengthColor = ['bg-gray-200', 'bg-red-400', 'bg-amber-400', 'bg-secondary', 'bg-emerald-500'][strength];
  const matches = confirm.length > 0 && next === confirm;
  const ready = current.length > 0 && checks[0].ok && checks[1].ok && checks[2].ok && matches && next !== current;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!ready || status === 'saving') return;
    setStatus('saving');
    setError('');
    try {
      const res = await fetch('/api/admin/account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword: current, newPassword: next, confirmPassword: confirm }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (res.ok && data?.ok) {
        setStatus('done');
        setCurrent(''); setNext(''); setConfirm('');
      } else if (res.status === 401) {
        router.replace('/admin/login?next=%2Fadmin%2Faccount');
      } else {
        setStatus('idle');
        setError(data?.error || `Update failed (HTTP ${res.status}).`);
      }
    } catch {
      setStatus('idle');
      setError('Network error — the server could not be reached.');
    }
  };

  const field = (
    id: string, label: string, value: string, set: (v: string) => void, shown: boolean, toggle: () => void, autoComplete: string,
  ) => (
    <div>
      <label htmlFor={id} className="block text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-1.5">{label}</label>
      <div className="relative">
        <input id={id} type={shown ? 'text' : 'password'} value={value} onChange={(e) => set(e.target.value)}
          autoComplete={autoComplete}
          className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3 pr-11 text-sm text-primary outline-none transition focus:border-secondary focus:bg-white focus:ring-4 focus:ring-secondary/15" />
        <button type="button" onClick={toggle} aria-label={shown ? 'Hide password' : 'Show password'}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition">
          <i className={`fas ${shown ? 'fa-eye-slash' : 'fa-eye'}`} aria-hidden="true" />
        </button>
      </div>
    </div>
  );

  if (status === 'done') {
    return (
      <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 shadow-sm lg:col-span-2" role="status">
        <div className="flex items-start gap-4">
          <span className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center shrink-0 shadow">
            <i className="fas fa-check text-white text-lg" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-lg font-bold text-primary mb-1">Password updated</h2>
            <p className="text-sm text-gray-600 mb-4">
              Your new password is active immediately and stored as a scrypt hash — it overrides the environment credential.
              Use it on your next sign-in. Other devices stay signed in until their sessions expire.
            </p>
            <button type="button" onClick={() => setStatus('idle')}
              className="inline-flex items-center gap-2 rounded-xl bg-secondary px-5 py-2.5 text-sm font-bold text-primary hover:bg-secondaryDark transition shadow-sm">
              <i className="fas fa-redo" aria-hidden="true" /> Change it again
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-2">
      <h2 className="mb-1 flex items-center gap-2.5 text-lg font-bold text-primary">
        <i className="fas fa-key text-secondaryDark" aria-hidden="true" /> Change password
      </h2>
      <p className="text-xs text-gray-400 mb-5">
        Stored as a salted scrypt hash on the server. The plain password never leaves this form over anything but HTTPS.
      </p>

      {error && (
        <div role="alert" className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-3.5 mb-5">
          <i className="fas fa-exclamation-triangle mt-0.5 text-red-500" aria-hidden="true" />
          <p className="text-xs font-semibold text-red-700">{error}</p>
        </div>
      )}

      <form onSubmit={submit} className="grid gap-5 lg:grid-cols-[1fr_260px]">
        <div className="space-y-4">
          {field('pw-current', 'Current password', current, setCurrent, show.c, () => setShow((s) => ({ ...s, c: !s.c })), 'current-password')}
          <div className="grid sm:grid-cols-2 gap-4">
            {field('pw-new', 'New password', next, setNext, show.n, () => setShow((s) => ({ ...s, n: !s.n })), 'new-password')}
            {field('pw-confirm', 'Confirm new password', confirm, setConfirm, show.f, () => setShow((s) => ({ ...s, f: !s.f })), 'new-password')}
          </div>
          {confirm.length > 0 && (
            <p className={`flex items-center gap-1.5 text-xs font-semibold ${matches ? 'text-emerald-600' : 'text-red-600'}`}>
              <i className={`fas ${matches ? 'fa-check-circle' : 'fa-times-circle'}`} aria-hidden="true" />
              {matches ? 'Passwords match.' : 'Passwords do not match yet.'}
            </p>
          )}
          <button type="submit" disabled={!ready || status === 'saving'}
            className="inline-flex items-center gap-2 rounded-xl bg-secondary px-6 py-3 text-sm font-bold text-primary shadow-sm transition hover:bg-secondaryDark disabled:cursor-not-allowed disabled:opacity-50">
            <i className={`fas ${status === 'saving' ? 'fa-circle-notch fa-spin' : 'fa-lock'}`} aria-hidden="true" />
            {status === 'saving' ? 'Updating…' : 'Update password'}
          </button>
        </div>

        <aside className="rounded-xl bg-gray-50/80 border border-gray-100 p-4 h-fit">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest mb-1.5">
            <span className="text-gray-400">Strength</span>
            <span className="text-primary">{strengthLabel}</span>
          </div>
          <div className="flex gap-1 mb-4">
            {[1, 2, 3, 4].map((i) => (
              <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i <= strength ? strengthColor : 'bg-gray-200'}`} />
            ))}
          </div>
          <ul className="space-y-2">
            {checks.map((c) => (
              <li key={c.label} className={`flex items-center gap-2 text-xs transition-colors ${c.ok ? 'text-emerald-600 font-semibold' : 'text-gray-400'}`}>
                <i className={`fas ${c.ok ? 'fa-check-circle' : 'fa-circle'} text-[10px]`} aria-hidden="true" /> {c.label}
              </li>
            ))}
          </ul>
        </aside>
      </form>
    </section>
  );
}