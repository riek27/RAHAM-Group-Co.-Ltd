'use client';
// components/contact/QuoteForm.tsx
import { useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import type { ContactContent } from '@/lib/contact';

const DEFAULT_WEB3FORMS_KEY = 'a880b517-b7fb-408c-bc62-0bce432da43e';

type Values = {
  name: string; email: string; phone: string; company: string;
  sector: string; location: string; budget: string; timeline: string; message: string;
};
type Status = 'idle' | 'sending' | 'success' | 'error' | 'mailto';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FORM_CSS = `
.contact-scroll { scrollbar-width: thin; scrollbar-color: #8F7335 rgba(15, 42, 74, 0.08); }
.contact-scroll::-webkit-scrollbar { width: 8px; }
.contact-scroll::-webkit-scrollbar-track { background: rgba(15, 42, 74, 0.06); border-radius: 8px; }
.contact-scroll::-webkit-scrollbar-thumb { background: #8F7335; border-radius: 8px; }
.contact-scroll::-webkit-scrollbar-thumb:hover { background: #C9A227; }
@keyframes qfPop { 0% { transform: scale(.6); opacity: 0; } 70% { transform: scale(1.08); } 100% { transform: scale(1); opacity: 1; } }
.qf-pop { animation: qfPop .5s cubic-bezier(.2,.9,.3,1.4) both; }
@media (prefers-reduced-motion: reduce) { .qf-pop { animation: none !important; } }
`;

const emptyValues = (): Values => ({
  name: '', email: '', phone: '', company: '', sector: '', location: '', budget: '', timeline: '', message: '',
});

export default function QuoteForm({
  settings,
  fallbackEmail,
}: {
  settings: ContactContent['form'];
  fallbackEmail: string;
}) {
  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | null>(null);

  // Use admin key if present, otherwise fall back to the built-in Web3Forms key
  const accessKey = (settings.accessKey || '').trim() || DEFAULT_WEB3FORMS_KEY;
  const hasKey = accessKey.length > 0;

  const set = (k: keyof Values) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const v = e.target.value;
    setValues((x) => ({ ...x, [k]: v }));
    if (errors[k]) setErrors((x) => { const n = { ...x }; delete n[k]; return n; });
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (values.name.trim().length < 2) e.name = 'Please enter your full name.';
    if (!EMAIL_RE.test(values.email.trim())) e.email = 'Please enter a valid email address.';
    if (!values.sector) e.sector = 'Please choose the closest sector.';
    if (values.message.trim().length < 10) e.message = 'Tell us a little more — at least 10 characters.';
    return e;
  };

  const requiredDone = [
    values.name.trim().length >= 2,
    EMAIL_RE.test(values.email.trim()),
    values.sector !== '',
    values.message.trim().length >= 10,
  ].filter(Boolean).length;

  const brief = () => {
    const lines: (string | false)[] = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      values.phone.trim() ? `Phone: ${values.phone.trim()}` : false,
      values.company.trim() ? `Organisation: ${values.company.trim()}` : false,
      `Sector: ${values.sector}`,
      values.location.trim() ? `Project location: ${values.location.trim()}` : false,
      values.budget ? `Budget range: ${values.budget}` : false,
      values.timeline ? `Timeline: ${values.timeline}` : false,
      '',
      'Project brief:',
      values.message.trim(),
    ];
    return lines.filter((l): l is string => l !== false).join('\n');
  };

  const copyBrief = async () => {
    const text = brief();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch { /* clipboard unavailable */ }
      ta.remove();
    }
    setCopied(true);
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const reset = () => {
    setValues(emptyValues());
    setErrors({});
    setErrorMsg('');
    setStatus('idle');
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (status === 'sending') return;
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = ['name', 'email', 'sector', 'message'].find((k) => e[k]);
      if (first) document.getElementById(`qf-${first}`)?.focus();
      return;
    }
    if (botcheck) { setStatus('success'); return; }

    if (!hasKey) {
      const subject = `${settings.subject || 'Quote request'} — ${values.sector}`;
      window.location.href = `mailto:${fallbackEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief())}`;
      setStatus('mailto');
      return;
    }

    setStatus('sending');
    setErrorMsg('');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `${settings.subject || 'New Quote Request — RAHAM Group Website'} — ${values.sector}`,
          from_name: 'RAHAM Website Quote Form',
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          organisation: values.company.trim(),
          sector: values.sector,
          project_location: values.location.trim(),
          budget_range: values.budget,
          timeline: values.timeline,
          message: values.message.trim(),
          botcheck: '',
        }),
      });
      const data = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
      if (res.ok && data?.success) {
        setStatus('success');
      } else {
        setStatus('error');
        setErrorMsg(data?.message || `Submission failed (HTTP ${res.status}). Please try again or email us directly.`);
      }
    } catch {
      setStatus('error');
      setErrorMsg('Network error — the form could not reach the server. Please try again, or email us directly.');
    }
  };

  const inputCls = (err?: string) =>
    `w-full rounded-xl border bg-gray-50/70 px-4 py-3 text-sm text-primary outline-none transition focus:bg-white focus:ring-4 placeholder:text-gray-400 ${
      err ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : 'border-gray-200 focus:border-secondary focus:ring-secondary/15'
    }`;

  const label = (id: string, text: string, required = false) => (
    <label htmlFor={id} className="block text-[11px] uppercase tracking-widest font-bold text-gray-500 mb-1.5">
      {text} {required && <span className="text-secondaryDark">*</span>}
    </label>
  );

  const err = (k: string) =>
    errors[k] ? (
      <p id={`qf-${k}-err`} className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600">
        <i className="fas fa-exclamation-circle" aria-hidden="true" /> {errors[k]}
      </p>
    ) : null;

  /* ── THANK YOU MESSAGE AFTER FORM SENT ── */
  if (status === 'success') {
    return (
      <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-8 md:p-12 text-center" role="status">
        <style>{FORM_CSS}</style>
        <span className="qf-pop relative w-20 h-20 mx-auto block mb-6">
          <span className="absolute inset-0 rounded-full bg-emerald-100" />
          <span className="absolute inset-[7px] rounded-full bg-emerald-500 flex items-center justify-center shadow-lg">
            <i className="fas fa-check text-2xl text-white" aria-hidden="true" />
          </span>
        </span>
        <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-3">
          {settings.successTitle || 'Thank you! Your message has been sent.'}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed max-w-md mx-auto mb-6">
          {settings.successBody ||
            'We have received your quote request and routed it to the right subsidiary desk. Expect a scoped reply within one working day.'}
        </p>
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          <span className="text-[11px] bg-secondary/10 border border-secondary/30 text-secondaryDark font-bold px-3 py-1.5 rounded-full">{values.sector}</span>
          <span className="text-[11px] bg-light border border-gray-200 text-gray-600 font-bold px-3 py-1.5 rounded-full">{values.email}</span>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset}
            className="inline-flex items-center gap-2 rounded-xl bg-secondary px-6 py-3 text-sm font-bold text-primary hover:bg-secondaryDark transition shadow-sm">
            <i className="fas fa-redo" aria-hidden="true" /> Send another message
          </button>
          <a href={`mailto:${fallbackEmail}`}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-6 py-3 text-sm font-bold text-primary hover:border-secondary hover:bg-secondary/10 transition">
            <i className="fas fa-envelope" aria-hidden="true" /> Email us directly
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-6 md:p-8">
      <style>{FORM_CSS}</style>

      {/* Required-field progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-widest font-bold mb-1.5">
          <span className="text-gray-400">Required fields</span>
          <span className={requiredDone === 4 ? 'text-emerald-600' : 'text-primary'}>{requiredDone} of 4 ready</span>
        </div>
        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div className={`h-full rounded-full transition-all duration-500 ${requiredDone === 4 ? 'bg-emerald-500' : 'bg-gradient-to-r from-secondary to-secondaryDark'}`}
            style={{ width: `${(requiredDone / 4) * 100}%` }} />
        </div>
      </div>

      {!hasKey && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 mb-6">
          <i className="fas fa-info-circle mt-0.5 text-amber-500" aria-hidden="true" />
          <p className="text-xs text-amber-700 leading-relaxed">{settings.noticeNoKey}</p>
        </div>
      )}

      {status === 'error' && (
        <div role="alert" className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 mb-6">
          <i className="fas fa-exclamation-triangle mt-0.5 text-red-500" aria-hidden="true" />
          <div className="text-xs text-red-700 leading-relaxed">
            <p className="font-bold mb-0.5">We couldn’t send that.</p>
            <p>{errorMsg}</p>
            <a href={`mailto:${fallbackEmail}`} className="inline-flex items-center gap-1.5 mt-2 font-bold text-red-700 underline underline-offset-2">
              <i className="fas fa-envelope" aria-hidden="true" /> {fallbackEmail}
            </a>
          </div>
        </div>
      )}

      {status === 'mailto' && (
        <div role="status" className="flex items-start gap-3 rounded-2xl border border-sky-200 bg-sky-50 p-4 mb-6">
          <i className="fas fa-paper-plane mt-0.5 text-sky-500" aria-hidden="true" />
          <div className="text-xs text-sky-800 leading-relaxed">
            <p className="font-bold mb-0.5">Your email app should have opened with the brief pre-filled.</p>
            <p>No email app? Copy the brief and send it to {fallbackEmail} from any inbox.</p>
            <div className="flex flex-wrap gap-2 mt-3">
              <button type="button" onClick={copyBrief}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-[11px] font-bold text-white hover:bg-sky-700 transition">
                <i className={`fas ${copied ? 'fa-check' : 'fa-copy'}`} aria-hidden="true" /> {copied ? 'Brief copied' : 'Copy brief'}
              </button>
              <button type="button" onClick={() => setStatus('idle')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 px-3.5 py-2 text-[11px] font-bold text-sky-700 hover:bg-sky-100 transition">
                <i className="fas fa-arrow-left" aria-hidden="true" /> Back to form
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Honeypot */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off"
        checked={botcheck} onChange={(e) => setBotcheck(e.target.checked)} aria-hidden="true" />

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          {label('qf-name', 'Full name', true)}
          <input id="qf-name" type="text" value={values.name} onChange={set('name')} placeholder="e.g. Deng Achol"
            className={inputCls(errors.name)} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'qf-name-err' : undefined} autoComplete="name" />
          {err('name')}
        </div>
        <div>
          {label('qf-email', 'Email', true)}
          <input id="qf-email" type="email" value={values.email} onChange={set('email')} placeholder="you@organisation.org"
            className={inputCls(errors.email)} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'qf-email-err' : undefined} autoComplete="email" />
          {err('email')}
        </div>
        <div>
          {label('qf-phone', 'Phone / WhatsApp')}
          <input id="qf-phone" type="tel" value={values.phone} onChange={set('phone')} placeholder="+211 …"
            className={inputCls()} autoComplete="tel" />
        </div>
        <div>
          {label('qf-company', 'Organisation')}
          <input id="qf-company" type="text" value={values.company} onChange={set('company')} placeholder="Company, NGO or agency"
            className={inputCls()} autoComplete="organization" />
        </div>
        <div>
          {label('qf-sector', 'Sector', true)}
          <div className="relative">
            <select id="qf-sector" value={values.sector} onChange={set('sector')}
              className={`${inputCls(errors.sector)} appearance-none pr-10 ${values.sector ? '' : 'text-gray-400'}`}
              aria-invalid={!!errors.sector} aria-describedby={errors.sector ? 'qf-sector-err' : undefined}>
              <option value="" disabled>Select a sector…</option>
              {settings.sectors.filter(Boolean).map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <i className="fas fa-chevron-down pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-secondaryDark" aria-hidden="true" />
          </div>
          {err('sector')}
        </div>
        <div>
          {label('qf-location', 'Project location')}
          <input id="qf-location" type="text" value={values.location} onChange={set('location')} placeholder="e.g. Juba · Bor · Malakal"
            className={inputCls()} />
        </div>
        <div>
          {label('qf-budget', 'Budget range')}
          <div className="relative">
            <select id="qf-budget" value={values.budget} onChange={set('budget')}
              className={`${inputCls()} appearance-none pr-10 ${values.budget ? '' : 'text-gray-400'}`}>
              <option value="">Prefer not to say</option>
              {settings.budgets.filter(Boolean).map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <i className="fas fa-chevron-down pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-secondaryDark" aria-hidden="true" />
          </div>
        </div>
        <div>
          {label('qf-timeline', 'Timeline')}
          <div className="relative">
            <select id="qf-timeline" value={values.timeline} onChange={set('timeline')}
              className={`${inputCls()} appearance-none pr-10 ${values.timeline ? '' : 'text-gray-400'}`}>
              <option value="">Select a timeline…</option>
              {settings.timelines.filter(Boolean).map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <i className="fas fa-chevron-down pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-secondaryDark" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="mt-4">
        {label('qf-message', 'Project brief', true)}
        <textarea id="qf-message" rows={6} value={values.message} onChange={set('message')}
          placeholder="What do you need built, moved, grown or sourced? Include quantities, site details and any deadlines…"
          className={`${inputCls(errors.message)} contact-scroll resize-y min-h-[140px]`}
          aria-invalid={!!errors.message} aria-describedby={errors.message ? 'qf-message-err' : undefined} />
        <div className="flex items-center justify-between mt-1.5">
          {err('message') ?? <span className="text-[11px] text-gray-400">Minimum 10 characters.</span>}
          <span className={`text-[11px] font-bold ${values.message.trim().length >= 10 ? 'text-emerald-600' : 'text-gray-400'}`}>
            {values.message.trim().length} characters
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 mt-6">
        <button type="submit" disabled={status === 'sending'}
          className="btn-shine inline-flex items-center gap-2 rounded-xl bg-secondary px-7 py-3.5 text-sm font-bold text-primary shadow-lg hover:bg-secondaryDark transition disabled:cursor-not-allowed disabled:opacity-60">
          <i className={`fas ${status === 'sending' ? 'fa-circle-notch fa-spin' : 'fa-paper-plane'}`} aria-hidden="true" />
          {status === 'sending' ? 'Sending…' : hasKey ? 'Send quote request' : 'Open email with brief'}
        </button>
        <button type="button" onClick={copyBrief}
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3.5 text-xs font-bold text-gray-500 hover:border-secondary hover:text-primary hover:bg-secondary/10 transition">
          <i className={`fas ${copied ? 'fa-check text-emerald-500' : 'fa-copy'}`} aria-hidden="true" /> {copied ? 'Brief copied' : 'Copy brief'}
        </button>
      </div>
      <p className="flex items-center gap-2 mt-4 text-[11px] text-gray-400">
        <i className="fas fa-lock text-secondaryDark" aria-hidden="true" />
        Your details go straight to the RAHAM team — never shared, never sold.
      </p>
    </form>
  );
}