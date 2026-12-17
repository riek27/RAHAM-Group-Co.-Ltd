'use client';
// components/admin/login/AdminLogin.tsx
import { useEffect, useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent, PointerEvent, ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import LogoMark from '../LogoMark';
import s from './admin-login.module.css';

/* ---------- icons ---------- */

function Svg({
  children,
  size = 18,
  className,
}: {
  children: ReactNode;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={1.8}
      strokeLinecap="round" strokeLinejoin="round"
      className={className} aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const ICONS: Record<string, ReactNode> = {
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
    </>
  ),
  lock: (
    <>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  eyeOff: (
    <>
      <path d="M3 3l18 18" />
      <path d="M10.6 5.8A9.8 9.8 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17.5 17.5 0 0 1-3 3.9M6.6 6.6A16.8 16.8 0 0 0 2.5 12S6 18.5 12 18.5a9.6 9.6 0 0 0 4.3-1" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </>
  ),
  shield: <path d="M12 2.5 4.5 5.5v6c0 5 3.2 8.3 7.5 10 4.3-1.7 7.5-5 7.5-10v-6L12 2.5Z" />,
  shieldCheck: (
    <>
      <path d="M12 2.5 4.5 5.5v6c0 5 3.2 8.3 7.5 10 4.3-1.7 7.5-5 7.5-10v-6L12 2.5Z" />
      <path d="m9 11.5 2.2 2.2L15.5 9" />
    </>
  ),
  arrowRight: (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  arrowUpRight: (
    <>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 11v5" />
      <path d="M12 7.5h.01" />
    </>
  ),
  alert: (
    <>
      <path d="M12 3 2.5 20h19L12 3Z" />
      <path d="M12 10v4" />
      <path d="M12 17h.01" />
    </>
  ),
  key: (
    <>
      <circle cx="7.5" cy="15.5" r="4.5" />
      <path d="M10.8 12.2 20 3" />
      <path d="m15 8 3 3" />
    </>
  ),
  bolt: <path d="M13 2 3.5 14h6L10 22l10.5-12h-6L13 2Z" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M2.5 12h19" />
      <path d="M12 2.5c3 3 3 16 0 19-3-3-3-16 0-19Z" />
    </>
  ),
};

/* ---------- static content ---------- */

const QUOTES = [
  {
    text: 'Discipline is the bridge between goals and accomplishment.',
    author: 'Jim Rohn',
    role: 'Author & Philosopher',
  },
  {
    text: 'Leadership is not about being in charge. It is about taking care of those in your charge.',
    author: 'Simon Sinek',
    role: 'Author & Ethnographer',
  },
  {
    text: 'Great things in business are never done by one person. They are done by a team of people.',
    author: 'Steve Jobs',
    role: 'Co-founder, Apple',
  },
];

const FEATURES = [
  { icon: ICONS.shieldCheck, title: 'Signed sessions', desc: 'HMAC-sealed, httpOnly cookies.' },
  { icon: ICONS.bolt, title: 'Lockout shield', desc: 'Five tries, then a timed lock.' },
  { icon: ICONS.globe, title: 'Edge-verified', desc: 'Every admin route checked at the edge.' },
];

const DUST = [
  { left: '6%', size: 3, delay: '0s', dur: '16s' },
  { left: '14%', size: 2, delay: '3.2s', dur: '19s' },
  { left: '22%', size: 4, delay: '6.5s', dur: '14s' },
  { left: '31%', size: 2, delay: '1.4s', dur: '21s' },
  { left: '40%', size: 3, delay: '8.2s', dur: '17s' },
  { left: '49%', size: 2, delay: '4.7s', dur: '20s' },
  { left: '58%', size: 4, delay: '2.3s', dur: '15s' },
  { left: '66%', size: 2, delay: '7.1s', dur: '18s' },
  { left: '74%', size: 3, delay: '0.9s', dur: '22s' },
  { left: '82%', size: 2, delay: '5.6s', dur: '16s' },
  { left: '90%', size: 4, delay: '3.8s', dur: '19s' },
  { left: '96%', size: 2, delay: '9.4s', dur: '17s' },
];

type LoginResponse = {
  ok?: boolean;
  error?: string;
  attemptsLeft?: number;
  retryAfter?: number;
};

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/* ---------- component ---------- */

export default function AdminLogin() {
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(false);
  const [capsOn, setCapsOn] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [errorKey, setErrorKey] = useState(0);
  const [attemptsLeft, setAttemptsLeft] = useState<number | null>(null);
  const [lockUntil, setLockUntil] = useState<number | null>(null);
  const [now, setNow] = useState<number | null>(null);
  const [quoteIdx, setQuoteIdx] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const redirectTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const busy = status !== 'idle';
  const lockRemaining =
    lockUntil && now ? Math.max(0, Math.ceil((lockUntil - now) / 1000)) : 0;

  /* clock + countdown tick */
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  /* rotating quotes */
  useEffect(() => {
    const id = setInterval(() => setQuoteIdx((i) => (i + 1) % QUOTES.length), 7000);
    return () => clearInterval(id);
  }, []);

  /* release lock when countdown ends */
  useEffect(() => {
    if (lockUntil && now && now >= lockUntil) {
      setLockUntil(null);
      setError(null);
      setAttemptsLeft(null);
    }
  }, [now, lockUntil]);

  /* cleanup */
  useEffect(() => {
    return () => {
      cancelAnimationFrame(rafRef.current);
      if (redirectTimer.current) clearTimeout(redirectTimer.current);
    };
  }, []);

  const timeStr = now
    ? new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
      }).format(now)
    : '––:––:––';

  const dateStr = now
    ? new Intl.DateTimeFormat('en-GB', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
      }).format(now)
    : '';

  const hour = now ? new Date(now).getHours() : -1;
  const greeting =
    hour < 0 ? 'Welcome' : hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  function handleCaps(e: KeyboardEvent<HTMLInputElement>) {
    if (e.getModifierState) setCapsOn(e.getModifierState('CapsLock'));
  }

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = rootRef.current;
    if (!el) return;
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = (e.clientY / window.innerHeight) * 2 - 1;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty('--px', x.toFixed(3));
      el.style.setProperty('--py', y.toFixed(3));
    });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || lockRemaining > 0) return;

    if (!username.trim() || !password) {
      setError('Enter both your username and password.');
      setErrorKey((k) => k + 1);
      return;
    }

    setError(null);
    setStatus('loading');
    const started = Date.now();

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password, remember }),
      });
      const data = (await res.json().catch(() => null)) as LoginResponse | null;

      const elapsed = Date.now() - started;
      if (elapsed < 600) await wait(600 - elapsed);

      if (res.ok && data?.ok) {
        setStatus('success');
        redirectTimer.current = setTimeout(() => {
          const params = new URLSearchParams(window.location.search);
          const raw = params.get('next');
          const target =
            raw && raw.startsWith('/admin') && !raw.startsWith('/admin/login')
              ? raw
              : '/admin';
          router.replace(target);
          router.refresh();
        }, 1000);
        return;
      }

      if (res.status === 429) {
        const retry = data?.retryAfter ?? 60;
        setLockUntil(Date.now() + retry * 1000);
        setError(data?.error ?? 'Too many attempts. Please wait.');
      } else {
        setError(data?.error ?? 'Sign-in failed. Please try again.');
        setAttemptsLeft(typeof data?.attemptsLeft === 'number' ? data.attemptsLeft : null);
      }
      setErrorKey((k) => k + 1);
      setStatus('idle');
    } catch {
      setError('Network error — check your connection and try again.');
      setErrorKey((k) => k + 1);
      setStatus('idle');
    }
  }

  const quote = QUOTES[quoteIdx];
  const year = new Date().getFullYear();

  return (
    <div ref={rootRef} className={s.root} onPointerMove={handlePointerMove}>
      {/* ambient background */}
      <div className={s.bg} aria-hidden="true">
        <span className={`${s.orb} ${s.orbA}`} />
        <span className={`${s.orb} ${s.orbB}`} />
        <span className={`${s.orb} ${s.orbC}`} />
        <span className={`${s.orb} ${s.orbD}`} />
        <div className={s.gridOverlay} />
        {DUST.map((d, i) => (
          <span
            key={i}
            className={s.dust}
            style={{
              left: d.left, width: d.size, height: d.size,
              animationDelay: d.delay, animationDuration: d.dur,
            }}
          />
        ))}
        <div className={s.grain} />
        <div className={s.vignette} />
      </div>

      <div className={s.shell}>
        {/* ---------- brand column ---------- */}
        <section className={s.brand}>
          <header className={s.brandTop}>
            <LogoMark size={46} />
            <div>
              <div className={s.wordName}>RAHAM GROUP</div>
              <div className={s.wordSub}>Admin Console</div>
            </div>
          </header>

          <div className={s.brandMid}>
            <span className={s.eyebrow}>
              <span className={s.pulseDot} />
              Private · Authorized personnel
            </span>
            <h1 className={s.headline}>
              Run the group.
              <br />
              <em className={s.headAccent}>Shape the future.</em>
            </h1>
            <p className={s.brandCopy}>
              One secure door to programs, pages and people — everything Raham
              runs, behind a single console.
            </p>

            <div className={s.quoteWrap}>
              <blockquote key={quoteIdx} className={s.quoteBox}>
                <p className={s.quoteText}>“{quote.text}”</p>
                <footer className={s.quoteMeta}>
                  <span className={s.quoteAuthor}>{quote.author}</span>
                  <span className={s.quoteRole}>{quote.role}</span>
                </footer>
              </blockquote>
              <div className={s.quoteDots} role="tablist" aria-label="Quotes">
                {QUOTES.map((q, i) => (
                  <button
                    key={q.author}
                    type="button"
                    role="tab"
                    aria-selected={i === quoteIdx}
                    aria-label={`Quote ${i + 1}`}
                    className={`${s.quoteDot} ${i === quoteIdx ? s.quoteDotActive : ''}`}
                    onClick={() => setQuoteIdx(i)}
                  />
                ))}
              </div>
            </div>

            <div className={s.features}>
              {FEATURES.map((f) => (
                <div key={f.title} className={s.feature}>
                  <span className={s.featureIcon}>
                    <Svg size={20}>{f.icon}</Svg>
                  </span>
                  <div>
                    <div className={s.featureTitle}>{f.title}</div>
                    <div className={s.featureDesc}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <footer className={s.brandFoot}>
            <div className={s.clock}>
              <div className={s.clockTime}>{timeStr}</div>
              <div className={s.clockDate}>
                {greeting}
                {dateStr ? ` · ${dateStr}` : ''}
              </div>
            </div>
            <span className={s.statusPill}>
              <span className={s.statusDot} />
              All systems operational
            </span>
          </footer>
        </section>

        {/* ---------- form column ---------- */}
        <section className={s.panel}>
          <div className={s.panelTop}>
            <span className={s.secureTag}>
              <Svg size={14}>{ICONS.shield}</Svg>
              Secure sign-in
            </span>
            <Link href="/" className={s.siteLink}>
              Back to website
              <Svg size={14}>{ICONS.arrowUpRight}</Svg>
            </Link>
          </div>

          <div className={s.card}>
            <div className={s.cardHead}>
              <span className={s.headIcon}>
                <Svg size={22}>{ICONS.key}</Svg>
              </span>
              <h2 className={s.title}>Welcome back</h2>
              <p className={s.subtitle}>
                Sign in to the Raham Group admin console. Access is limited to
                authorized personnel.
              </p>
            </div>

            <form className={s.form} onSubmit={handleSubmit} noValidate>
              <div className={s.field}>
                <label className={s.label} htmlFor="rg-username">Username</label>
                <div className={s.inputWrap}>
                  <span className={s.inputIcon}><Svg size={18}>{ICONS.user}</Svg></span>
                  <input
                    id="rg-username"
                    className={s.input}
                    type="text"
                    autoComplete="username"
                    autoFocus
                    spellCheck={false}
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={busy}
                    aria-invalid={!!error}
                    required
                  />
                </div>
              </div>

              <div className={s.field}>
                <div className={s.labelRow}>
                  <label className={s.label} htmlFor="rg-password">Password</label>
                  {capsOn && <span className={s.capsHint}>⇪ Caps Lock is on</span>}
                </div>
                <div className={s.inputWrap}>
                  <span className={s.inputIcon}><Svg size={18}>{ICONS.lock}</Svg></span>
                  <input
                    id="rg-password"
                    className={s.input}
                    type={showPw ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyDown={handleCaps}
                    onKeyUp={handleCaps}
                    onBlur={() => setCapsOn(false)}
                    disabled={busy}
                    aria-invalid={!!error}
                    aria-describedby={error ? 'rg-login-error' : undefined}
                    required
                  />
                  <button
                    type="button"
                    className={s.eyeBtn}
                    onClick={() => setShowPw((v) => !v)}
                    aria-label={showPw ? 'Hide password' : 'Show password'}
                    aria-pressed={showPw}
                  >
                    <Svg size={18}>{showPw ? ICONS.eyeOff : ICONS.eye}</Svg>
                  </button>
                </div>
              </div>

              <div className={s.optionsRow}>
                <label className={s.switch}>
                  <input
                    type="checkbox"
                    className={s.switchInput}
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    disabled={busy}
                  />
                  <span className={s.switchTrack}><span className={s.switchThumb} /></span>
                  <span className={s.switchText}>
                    <span className={s.switchLabel}>Keep me signed in</span>
                    <span className={s.switchHint}>
                      {remember ? '7 days on this device' : '8-hour session'}
                    </span>
                  </span>
                </label>
                <button
                  type="button"
                  className={s.forgotBtn}
                  onClick={() => setHelpOpen((v) => !v)}
                  aria-expanded={helpOpen}
                >
                  Forgot password?
                </button>
              </div>

              {helpOpen && (
                <div className={s.helpNote}>
                  <Svg size={16}>{ICONS.info}</Svg>
                  <span>
                    Credentials are managed internally. Contact your system
                    administrator to have access reset — no reset links are sent
                    from this page.
                  </span>
                </div>
              )}

              {error && (
                <div key={errorKey} id="rg-login-error" role="alert" className={s.errorAlert}>
                  <span className={s.errorIcon}><Svg size={18}>{ICONS.alert}</Svg></span>
                  <span className={s.errorText}>
                    {lockRemaining > 0
                      ? `Too many failed attempts. Try again in ${lockRemaining}s.`
                      : error}
                    {attemptsLeft !== null && attemptsLeft > 0 && attemptsLeft <= 3 && lockRemaining === 0 && (
                      <span className={s.attemptsNote}>
                        {attemptsLeft} {attemptsLeft === 1 ? 'attempt' : 'attempts'} remaining
                        before a temporary lock.
                      </span>
                    )}
                  </span>
                </div>
              )}

              <button
                type="submit"
                className={s.submitBtn}
                disabled={busy || lockRemaining > 0}
              >
                <span className={s.submitInner}>
                  {status === 'loading' ? (
                    <>
                      <span className={s.spinner} />
                      Verifying credentials…
                    </>
                  ) : lockRemaining > 0 ? (
                    `Locked — retry in ${lockRemaining}s`
                  ) : (
                    <>
                      Sign in to console
                      <Svg size={16} className={s.btnArrow}>{ICONS.arrowRight}</Svg>
                    </>
                  )}
                </span>
              </button>
            </form>

            <div className={s.cardFoot}>
              <Svg size={14}>{ICONS.shieldCheck}</Svg>
              Protected by Raham Shield · encrypted, signed session
            </div>

            {status === 'success' && (
              <div className={s.successOverlay} aria-live="polite">
                <svg className={s.successRing} viewBox="0 0 96 96" width="88" height="88" fill="none">
                  <circle className={s.successCircle} cx="48" cy="48" r="42" stroke="#17B890" strokeWidth="3" />
                  <path
                    className={s.successCheck}
                    d="M30 49.5 43 62l24-27"
                    stroke="#7FE0C3" strokeWidth="4"
                    strokeLinecap="round" strokeLinejoin="round"
                  />
                </svg>
                <div className={s.successTitle}>Access granted</div>
                <div className={s.successSub}>Opening your console…</div>
              </div>
            )}
          </div>

          <p className={s.copyright}>
            © {year} Raham Group · Unauthorized access is prohibited.
          </p>
        </section>
      </div>
    </div>
  );
}