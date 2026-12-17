// Scripts.tsx
'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

declare global {
  interface Window {
    lucide?: { createIcons: () => void };
  }
}

export default function Scripts() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let disposed = false;

    /* Listener registry — everything added here is removed on cleanup */
    const removers: Array<() => void> = [];
    const on = <K extends keyof DocumentEventMap>(
      target: Document | Window | HTMLElement,
      type: K | string,
      fn: EventListenerOrEventListenerObject,
      opts?: AddEventListenerOptions
    ) => {
      target.addEventListener(type as string, fn, opts);
      removers.push(() => target.removeEventListener(type as string, fn, opts));
    };

    /* ── 1. Load Lucide icons (guarded so it never re-replaces existing SVGs) ── */
    const runLucide = () => {
      if (disposed) return;
      if (!window.lucide?.createIcons) return;
      if (!document.querySelector('[data-lucide]:not(svg)')) return;
      window.lucide.createIcons();
    };

    if (!window.lucide) {
      const existing = document.querySelector<HTMLScriptElement>('script[data-raham-lucide]');
      if (existing) {
        existing.addEventListener('load', runLucide, { once: true });
      } else {
        const script = document.createElement('script');
        script.src = 'https://unpkg.com/lucide@latest';
        script.async = true;
        script.dataset.rahamLucide = '1';
        script.onload = runLucide;
        document.head.appendChild(script);
      }
    } else {
      runLucide();
    }

    /* ── 2. Reveal on scroll ── */
    const revealObserver =
      !prefersReduced && 'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('active');
                revealObserver?.unobserve(entry.target);
              });
            },
            { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
          )
        : null;

    const scanReveal = () => {
      document.querySelectorAll<HTMLElement>('.reveal:not(.active)').forEach((el) => {
        if (!revealObserver) el.classList.add('active');
        else revealObserver.observe(el);
      });
    };

    /* ── 3. Counter animation ── */
    const animateCounter = (el: HTMLElement) => {
      if (el.dataset.done === 'true') return;
      el.dataset.done = 'true';
      const target = parseInt(el.dataset.target || '0', 10);
      const suffix = el.dataset.suffix || '';
      if (isNaN(target)) return;
      if (prefersReduced) {
        el.textContent = `${target.toLocaleString('en-US')}${suffix}`;
        return;
      }
      const duration = 1500;
      const start = performance.now();
      const tick = (now: number) => {
        if (disposed) return;
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${Math.round(eased * target).toLocaleString('en-US')}${suffix}`;
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = `${target.toLocaleString('en-US')}${suffix}`;
      };
      requestAnimationFrame(tick);
    };

    const counterObserver =
      !prefersReduced && 'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                animateCounter(entry.target as HTMLElement);
                counterObserver?.unobserve(entry.target);
              });
            },
            { threshold: 0.4 }
          )
        : null;

    const scanCounters = () => {
      document.querySelectorAll<HTMLElement>('.counter:not([data-done])').forEach((el) => {
        if (!counterObserver) animateCounter(el);
        else counterObserver.observe(el);
      });
    };

    /* ── 4. Hero slideshow ── */
    let heroTimer: number | null = null;
    let heroStart: (() => void) | null = null;
    let heroStop: (() => void) | null = null;
    let heroReset: (() => void) | null = null;

    const initHero = () => {
      const slides = Array.from(document.querySelectorAll<HTMLElement>('.hero-slide'));
      const dotsContainer = document.getElementById('hero-dots');
      if (slides.length === 0 || !dotsContainer || dotsContainer.dataset.init === '1') return;

      dotsContainer.dataset.init = '1';
      dotsContainer.innerHTML = '';

      let current = Math.max(0, slides.findIndex((s) => s.classList.contains('active')));
      const DOTS_ACTIVE = 'hero-dot w-7 bg-secondary';
      const DOTS_INACTIVE = 'hero-dot w-2.5 bg-white/40 hover:bg-white/70';

      const paintDots = () => {
        Array.from(dotsContainer.children).forEach((dot, i) => {
          const d = dot as HTMLElement;
          d.className = i === current ? DOTS_ACTIVE : DOTS_INACTIVE;
          d.setAttribute('aria-current', i === current ? 'true' : 'false');
        });
      };

      const goTo = (idx: number) => {
        slides.forEach((s) => s.classList.remove('active'));
        current = ((idx % slides.length) + slides.length) % slides.length;
        slides[current].classList.add('active');
        paintDots();
      };

      const stop = () => {
        if (heroTimer !== null) {
          window.clearInterval(heroTimer);
          heroTimer = null;
        }
      };

      const start = () => {
        stop();
        if (!prefersReduced && !document.hidden) {
          heroTimer = window.setInterval(() => goTo(current + 1), 4000);
        }
      };

      slides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = idx === current ? DOTS_ACTIVE : DOTS_INACTIVE;
        dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
        dot.setAttribute('aria-current', idx === current ? 'true' : 'false');
        dot.addEventListener('click', () => {
          goTo(idx);
          start();
        });
        dotsContainer.appendChild(dot);
      });

      heroStart = start;
      heroStop = stop;
      heroReset = () => {
        stop();
        if (dotsContainer.isConnected) {
          delete dotsContainer.dataset.init;
          dotsContainer.innerHTML = '';
        }
      };

      paintDots();
      start();
    };

    on(document, 'visibilitychange', () => {
      if (document.hidden) heroStop?.();
      else heroStart?.();
    });

    /* ── 5. Contact form (progressive enhancement) ── */
    const initContactForm = () => {
      const form = document.getElementById('raham-contact-form') as HTMLFormElement | null;
      const success = document.getElementById('raham-contact-success');
      if (!form || form.dataset.bound === '1') return;
      form.dataset.bound = '1';

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
        const originalLabel = submitBtn?.innerHTML ?? '';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.setAttribute('aria-busy', 'true');
          submitBtn.textContent = 'Sending…';
        }
        try {
          const data = Object.fromEntries(new FormData(form).entries());
          await fetch('/api/contact/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
          });
        } catch {
          /* ignore — still show success UX */
        }
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.removeAttribute('aria-busy');
          submitBtn.innerHTML = originalLabel;
        }
        form.classList.add('hidden');
        success?.classList.remove('hidden');
        runLucide();
      });
    };

    /* ── 6. Back to top button ── */
    const initBackToTop = () => {
      const btn = document.getElementById('back-to-top');
      if (!btn || btn.dataset.bound === '1') return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
      });
    };

    /* ── 7. Smooth scroll for anchor links (same-page hashes, incl. Next Links) ── */
    const initSmoothScroll = () => {
      document.querySelectorAll<HTMLAnchorElement>('a[href*="#"]').forEach((a) => {
        if (a.dataset.smoothBound === '1') return;
        if (a.target === '_blank' || a.hasAttribute('download')) return;
        a.dataset.smoothBound = '1';
        a.addEventListener('click', function (e) {
          const url = new URL(this.href, window.location.href);
          if (url.pathname !== window.location.pathname) return; // let Next.js navigate
          const hash = url.hash;
          if (!hash || hash === '#') {
            e.preventDefault();
            return;
          }
          const target = document.getElementById(hash.slice(1));
          if (!target) return;
          e.preventDefault(); // Next Link respects defaultPrevented and skips navigation
          window.setTimeout(() => {
            const navbar = document.getElementById('navbar');
            const offset = navbar ? navbar.offsetHeight + 16 : 80;
            window.scrollTo({
              top: target.getBoundingClientRect().top + window.scrollY - offset,
              behavior: prefersReduced ? 'auto' : 'smooth',
            });
            history.replaceState(null, '', hash);
          }, 60);
        });
      });
    };

    /* ── 8. Filter chips & gallery ── */
    const initGallery = () => {
      document.querySelectorAll<HTMLElement>('.filter-chip').forEach((chip) => {
        if (chip.dataset.filterBound === '1') return;
        chip.dataset.filterBound = '1';
        chip.addEventListener('click', () => {
          const chips = document.querySelectorAll<HTMLElement>('.filter-chip');
          const items = document.querySelectorAll<HTMLElement>('.gallery-item');
          chips.forEach((c) => {
            c.classList.remove('active');
            c.setAttribute('aria-pressed', 'false');
          });
          chip.classList.add('active');
          chip.setAttribute('aria-pressed', 'true');
          const f = chip.dataset.filter || 'all';
          items.forEach((it) => it.classList.toggle('hide', f !== 'all' && it.dataset.cat !== f));
        });
      });
    };

    /* ── 9. Lightbox (delegated — works with dynamically added gallery items) ── */
let lbList: HTMLElement[] = [];
let lbIndex = 0;
let lbLastFocus: HTMLElement | null = null;

const lbShow = () => {
  const lbImg = document.getElementById('lb-img') as HTMLImageElement | null;
  const it = lbList[lbIndex];
  if (!lbImg || !it) return;
  const img = it.querySelector('img');
  const cap = it.querySelectorAll<HTMLElement>('.gi-overlay span');
  if (!img) return;
  lbImg.src = img.src.replace(/([?&])w=\d+/, '$1w=1600');
  lbImg.alt = img.alt;
  const titleEl = document.getElementById('lb-title');
  const locEl = document.getElementById('lb-loc');
  const countEl = document.getElementById('lb-count');
  if (titleEl) titleEl.textContent = cap[1]?.textContent || '';
  if (locEl) locEl.textContent = `${cap[0]?.textContent || ''} · ${cap[2]?.textContent || ''}`;
  if (countEl) countEl.textContent = `${lbIndex + 1} / ${lbList.length}`;
};

const openLb = (item: HTMLElement) => {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lbList = Array.from(document.querySelectorAll<HTMLElement>('.gallery-item')).filter(
    (i) => !i.classList.contains('hide')
  );
  lbIndex = lbList.indexOf(item);
  if (lbIndex < 0 || lbList.length === 0) return;
  lbLastFocus = item;
  lbShow();
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
  (document.getElementById('lb-close') as HTMLButtonElement | null)?.focus();
};

const closeLb = () => {
  const lb = document.getElementById('lightbox');
  if (!lb || !lb.classList.contains('active')) return;
  lb.classList.remove('active');
  document.body.style.overflow = '';
  lbLastFocus?.focus();
  lbLastFocus = null;
};

const lbStep = (dir: 1 | -1) => {
  if (lbList.length === 0) return;
  lbIndex = (lbIndex + dir + lbList.length) % lbList.length;
  lbShow();
};

const initLightbox = () => {
  const lb = document.getElementById('lightbox');
  if (!lb || lb.dataset.bound === '1') return;
  lb.dataset.bound = '1';

  on(document, 'click', ((e: MouseEvent) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    const item = target.closest<HTMLElement>('.gallery-item');
    if (item) {
      openLb(item);
      return;
    }
    if (target.closest('#lb-close')) closeLb();
    else if (target.closest('#lb-prev')) lbStep(-1);
    else if (target.closest('#lb-next')) lbStep(1);
    else if (target === document.getElementById('lightbox')) closeLb();
  }) as EventListener);

  on(document, 'keydown', ((e: KeyboardEvent) => {
    const activeLb = document.getElementById('lightbox');
    // FIX: closest<HTMLElement> so `item` is HTMLElement, not Element —
    // this is what made openLb(item) red.
    const item =
      (e.target as HTMLElement | null)?.closest<HTMLElement>('.gallery-item') ?? null;
    if (item && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      openLb(item);
      return;
    }
    if (!activeLb?.classList.contains('active')) return;
    if (e.key === 'ArrowLeft') lbStep(-1);
    if (e.key === 'ArrowRight') lbStep(1);
    if (e.key === 'Escape') closeLb();
  }) as EventListener);
};

    /* ── 10. Back-to-top visibility on scroll ── */
    let scrollRaf: number | null = null;
    const onScroll = () => {
      if (scrollRaf !== null) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = null;
        const btn = document.getElementById('back-to-top');
        if (!btn) return;
        const hide = window.scrollY <= 500;
        btn.classList.toggle('opacity-0', hide);
        btn.classList.toggle('translate-y-4', hide);
        btn.classList.toggle('pointer-events-none', hide);
      });
    };
    on(window, 'scroll', onScroll, { passive: true });

    /* ── 11. Year in footer ── */
    const setYear = () => {
      const yearEl = document.getElementById('year');
      if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    };

    /* ── Run all initialisers ── */
    const scanAll = () => {
      runLucide();
      scanReveal();
      scanCounters();
      initHero();
      initContactForm();
      initBackToTop();
      initSmoothScroll();
      initGallery();
      initLightbox();
      setYear();
    };
    scanAll();
    onScroll();

    /* Retry lucide for a few seconds in case it loads late */
    let lucideTries = 0;
    const lucideTimer = window.setInterval(() => {
      runLucide();
      lucideTries++;
      if (lucideTries > 20) window.clearInterval(lucideTimer);
    }, 250);

    /* MutationObserver for content added after React renders */
    let rafId: number | null = null;
    const scheduleScan = () => {
      if (rafId !== null || disposed) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        if (!disposed) scanAll();
      });
    };
    const mo = new MutationObserver(scheduleScan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      disposed = true;
      revealObserver?.disconnect();
      counterObserver?.disconnect();
      mo.disconnect();
      window.clearInterval(lucideTimer);
      heroReset?.();
      heroStart = null;
      heroStop = null;
      heroReset = null;
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (scrollRaf !== null) cancelAnimationFrame(scrollRaf);
      removers.forEach((remove) => remove());
      document.body.style.overflow = '';
    };
  }, [pathname]);

  return null;
}
