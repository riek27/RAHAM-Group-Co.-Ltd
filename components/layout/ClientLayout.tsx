'use client';
// components/layout/ClientLayout.tsx
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import type { SiteSettings } from '@/lib/settings-defaults';
import Header from './Header';
import Footer from './Footer';

/* ---------- Types ---------- */

type SessionUser = { username: string; name: string; role: string };
type SessionResponse = {
  authenticated: boolean;
  user: SessionUser | null;
  expiresAt: number | null;
};
type AuthState = 'idle' | 'checking' | 'authed' | 'denied';
type NavItem = { href: string; label: string; icon: string };

/* ---------- Admin navigation ---------- */

const ADMIN_NAV_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: 'Overview',
    items: [
      { href: '/admin/dashboard', label: 'Dashboard', icon: 'fas fa-chart-pie' },
    ],
  },
  {
    title: 'Content',
    items: [
      { href: '/admin/homepage', label: 'Homepage', icon: 'fas fa-home' },
      { href: '/admin/about', label: 'About Us', icon: 'fas fa-info-circle' },
      { href: '/admin/leadership', label: 'Leadership', icon: 'fas fa-users' },
      { href: '/admin/subsidiaries', label: 'Subsidiaries', icon: 'fas fa-building' },
      { href: '/admin/services', label: 'Services', icon: 'fas fa-concierge-bell' },
      { href: '/admin/projects', label: 'Projects', icon: 'fas fa-folder-open' },
      { href: '/admin/news', label: 'News', icon: 'fas fa-newspaper' },
      { href: '/admin/contact', label: 'Contact', icon: 'fas fa-envelope' },
    ],
  },
  {
    title: 'Subsidiaries',
    items: [
      { href: '/admin/ayiikos', label: 'Ayiikos Eng.', icon: 'fas fa-hard-hat' },
      { href: '/admin/hiba', label: 'Hiba Trading', icon: 'fas fa-truck' },
      { href: '/admin/mocha', label: 'Mocha Ent.', icon: 'fas fa-ship' },
      { href: '/admin/rabbai', label: 'Rabbai Agro', icon: 'fas fa-seedling' },
      { href: '/admin/alubol', label: 'Alubol Mining', icon: 'fas fa-gem' },
    ],
  },
  {
    title: 'Account',
    items: [
      { href: '/admin/account', label: 'Account', icon: 'fas fa-user-shield' },
      { href: '/admin/settings', label: 'Settings', icon: 'fas fa-cog' },
    ],
  },
];

function isActive(pathname: string, href: string): boolean {
  if (href === '/admin' || href === '/admin/dashboard') {
    return pathname === href;
  }
  return pathname === href || pathname.startsWith(href + '/');
}

/* ---------- Component ---------- */

export default function ClientLayout({
  children,
  settings,
}: {
  children: ReactNode;
  settings?: SiteSettings;
}) {
  const pathname = usePathname() ?? '';
  const router = useRouter();

  const isAdmin = pathname.startsWith('/admin');
  const isBareAdmin = pathname === '/admin/login' || pathname === '/admin';

  const [authState, setAuthState] = useState<AuthState>('idle');
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const verifiedRef = useRef(false);

  /* Clear any legacy localStorage tokens once on mount. */
  useEffect(() => {
    try { localStorage.removeItem('raham-admin-auth'); } catch { /* noop */ }
  }, []);

  /* Verify the session before rendering any gated admin page. */
  useEffect(() => {
    if (!isAdmin || isBareAdmin) {
      verifiedRef.current = false;
      setUser(null);
      setAuthState('idle');
      return;
    }

    let cancelled = false;
    if (!verifiedRef.current) setAuthState('checking');

    (async () => {
      try {
        const res = await fetch('/api/auth/session', { cache: 'no-store' });
        const data = (await res.json()) as SessionResponse;
        if (cancelled) return;

        if (data.authenticated) {
          verifiedRef.current = true;
          setUser(data.user);
          setAuthState('authed');
        } else {
          verifiedRef.current = false;
          setUser(null);
          setAuthState('denied');
          router.replace(`/admin/login?next=${encodeURIComponent(pathname)}`);
        }
      } catch {
        if (cancelled) return;
        if (verifiedRef.current) return;
        setAuthState('denied');
        router.replace('/admin/login');
      }
    })();

    return () => { cancelled = true; };
  }, [pathname, isAdmin, isBareAdmin, router]);

  /* Close the mobile drawer on route change. */
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  /* Lock body scroll and wire Escape while the drawer is open. */
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  async function handleLogout() {
    if (loggingOut) return;
    setLoggingOut(true);
    try { await fetch('/api/auth/logout', { method: 'POST' }); } catch { /* noop */ }
    try { localStorage.removeItem('raham-admin-auth'); } catch { /* noop */ }
    verifiedRef.current = false;
    setUser(null);
    setAuthState('idle');
    setMenuOpen(false);
    router.replace('/admin/login');
    router.refresh();
  }

  /* ---------- Bare admin pages (login / gate) ---------- */
  if (isBareAdmin) return <>{children}</>;

  /* ---------- Public shell ---------- */
  if (!isAdmin) {
    return (
      <>
        <Header settings={settings} />
        <main className="min-h-screen">{children}</main>
        <Footer settings={settings} />
      </>
    );
  }

  /* ---------- Auth gate ---------- */
  if (authState === 'checking' || authState === 'idle') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-50">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-gray-500 font-medium">Verifying your secure session…</p>
      </div>
    );
  }

  if (authState === 'denied') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-50">
        <i className="fas fa-lock text-2xl text-primary" aria-hidden="true" />
        <p className="text-sm text-gray-500">Redirecting to secure login…</p>
      </div>
    );
  }

  /* ---------- Admin shell ---------- */
  const displayName = user?.name || 'Administrator';
  const displayUser = user?.username || 'admin';
  const displayRole = user?.role === 'superadmin' ? 'Superadmin' : user?.role || 'Admin';

  const brandLogo = settings?.brand?.logo;
  const brandAlt = settings?.brand?.logoAlt || `${settings?.brand?.shortName || 'RAHAM'} Group`;
  const brandShortName = settings?.brand?.shortName || 'RAHAM';

  const navLink = (item: NavItem) => {
    const active = isActive(pathname, item.href);
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? 'page' : undefined}
        className={`relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
          active ? 'bg-white/15 text-secondary' : 'text-white/70 hover:bg-white/5 hover:text-white'
        }`}
      >
        {active && (
          <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-full bg-secondary" />
        )}
        <i className={`${item.icon} w-4 text-center`} aria-hidden="true" />
        {item.label}
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile top bar */}
      <div className="lg:hidden sticky top-0 z-30 bg-primary text-white border-b border-white/10">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open admin menu"
            aria-expanded={menuOpen}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
          >
            <i className="fas fa-bars text-lg" aria-hidden="true" />
          </button>

          <Link href="/admin/dashboard" className="flex items-center gap-2.5">
            {brandLogo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={brandLogo} alt={brandAlt} className="h-7 w-auto object-contain" />
            ) : (
              <span className="w-8 h-8 rounded-lg bg-secondary text-primary font-extrabold text-xs flex items-center justify-center">
                R
              </span>
            )}
            <span className="text-sm font-bold">{brandShortName} Admin</span>
          </Link>

          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View site"
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
          >
            <i className="fas fa-external-link-alt" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Drawer backdrop */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`fixed top-0 left-0 lg:sticky lg:top-0 z-50 lg:z-20 w-72 lg:w-64 h-screen bg-primary text-white flex-shrink-0 flex flex-col border-r border-white/10 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
            menuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {/* Brand */}
          <div className="px-5 py-5 border-b border-white/10 flex items-center gap-3">
            <Link href="/admin/dashboard" className="flex items-center gap-3 min-w-0 flex-1">
              {brandLogo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={brandLogo} alt={brandAlt} className="h-10 w-auto object-contain" />
              ) : (
                <div className="w-10 h-10 rounded-xl bg-secondary text-primary font-extrabold text-sm flex items-center justify-center flex-shrink-0">
                  R
                </div>
              )}
              <div className="min-w-0">
                <p className="text-sm font-bold leading-tight">{brandShortName} Admin</p>
                <p className="text-[11px] text-secondary leading-tight font-semibold">
                  Content Manager
                </p>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg text-white/60 hover:bg-white/10 hover:text-white transition-colors"
            >
              <i className="fas fa-times" aria-hidden="true" />
            </button>
          </div>

          {/* Nav */}
          <nav className="p-3 flex-1 overflow-y-auto">
            {ADMIN_NAV_GROUPS.map((group, gi) => (
              <div key={group.title} className={gi > 0 ? 'mt-3 pt-3 border-t border-white/10' : ''}>
                <p className="px-3 pb-2 text-[10px] font-extrabold text-white/40 uppercase tracking-widest">
                  {group.title}
                </p>
                <div className="space-y-0.5">{group.items.map(navLink)}</div>
              </div>
            ))}
          </nav>

          {/* User block */}
          <div className="p-3 border-t border-white/10 space-y-1">
            <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-white/5 mb-1">
              <span className="w-8 h-8 rounded-full bg-secondary/20 text-secondary text-xs font-extrabold flex items-center justify-center uppercase flex-shrink-0">
                {displayUser.charAt(0)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-semibold text-white truncate">
                  {displayName}
                </span>
                <span className="block text-[11px] text-white/50 truncate">
                  {displayUser} · {displayRole}
                </span>
              </span>
              <span
                className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0"
                title="Session active"
              />
            </div>

            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/60 hover:bg-white/5 hover:text-white transition-colors"
            >
              <i className="fas fa-external-link-alt w-4 text-center" aria-hidden="true" /> View Site
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/60 hover:bg-red-500/20 hover:text-red-300 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <i
                className={`fas ${
                  loggingOut ? 'fa-circle-notch fa-spin' : 'fa-sign-out-alt'
                } w-4 text-center`}
                aria-hidden="true"
              />
              {loggingOut ? 'Signing out…' : 'Logout'}
            </button>
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 min-w-0 p-5 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}