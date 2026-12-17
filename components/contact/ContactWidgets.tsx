'use client';
// components/contact/ContactWidgets.tsx
import { useRef, useState } from 'react';
import type { FaqItem } from '@/lib/contact';

const WIDGET_CSS = `
@keyframes mapPulse { 0%, 100% { opacity: .45; } 50% { opacity: 1; } }
.map-pulse { animation: mapPulse 1.6s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .map-pulse { animation: none !important; } }
`;

export function MapPanel({ embedUrl, title, mapQuery }: { embedUrl: string; title: string; mapQuery: string }) {
  const [loaded, setLoaded] = useState(false);
  const [frameKey, setFrameKey] = useState(0);
  const google = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;
  const osm = `https://www.openstreetmap.org/search?query=${encodeURIComponent(mapQuery)}`;

  return (
    <div className="relative rounded-[2rem] overflow-hidden border border-gray-100 shadow-2xl bg-white">
      <style>{WIDGET_CSS}</style>
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-gray-100 bg-white">
        <span className="inline-flex items-center gap-2.5 text-sm font-bold text-primary">
          <span className="w-8 h-8 rounded-lg bg-secondary/15 flex items-center justify-center">
            <i className="fas fa-map-marker-alt text-secondaryDark" aria-hidden="true" />
          </span>
          {title}
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-600">
          <span className={`w-1.5 h-1.5 rounded-full ${loaded ? 'bg-emerald-500' : 'bg-amber-400 animate-pulse'}`} />
          {loaded ? 'Live map' : 'Loading'}
        </span>
      </div>

      <div className="relative h-[420px] bg-light">
        {!loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3"
            style={{ backgroundImage: 'linear-gradient(rgba(15,42,74,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(15,42,74,0.05) 1px, transparent 1px)', backgroundSize: '36px 36px' }}
            aria-hidden="true">
            <span className="map-pulse w-14 h-14 rounded-2xl bg-secondary/15 flex items-center justify-center">
              <i className="fas fa-map-marked-alt text-2xl text-secondaryDark" />
            </span>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Loading map of Juba…</span>
          </div>
        )}
        <iframe
          key={frameKey}
          src={embedUrl}
          title={`Map showing ${title}`}
          className={`w-full h-full border-0 transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          referrerPolicy="no-referrer-when-downgrade"
        />
        <span className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-xl bg-primary/85 backdrop-blur border border-white/15 px-4 py-2 text-xs font-bold text-white shadow-lg">
          <i className="fas fa-map-pin text-secondary" aria-hidden="true" /> {title}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 px-5 py-4 border-t border-gray-100 bg-white">
        <button type="button" onClick={() => { setLoaded(false); setFrameKey((k) => k + 1); }}
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-xs font-bold text-gray-500 hover:border-secondary hover:text-primary hover:bg-secondary/10 transition">
          <i className="fas fa-sync-alt" aria-hidden="true" /> Reload map
        </button>
        <a href={google} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-secondary px-4 py-2 text-xs font-bold text-primary hover:bg-secondaryDark transition shadow-sm">
          <i className="fas fa-directions" aria-hidden="true" /> Open in Google Maps
        </a>
        <a href={osm} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-xs font-bold text-gray-500 hover:border-secondary hover:text-primary hover:bg-secondary/10 transition">
          <i className="fas fa-external-link-alt" aria-hidden="true" /> OpenStreetMap
        </a>
      </div>
    </div>
  );
}

export function FaqList({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.filter((it) => it.q).map((it, i) => {
        const on = open === i;
        return (
          <div key={i} className={`rounded-2xl border bg-white transition-all duration-300 ${on ? 'border-secondary/50 shadow-lg' : 'border-gray-100 shadow-sm hover:border-secondary/30'}`}>
            <button type="button" onClick={() => setOpen(on ? null : i)} aria-expanded={on} aria-controls={`faq-panel-${i}`}
              className="w-full flex items-center gap-4 text-left px-5 md:px-6 py-4">
              <span className={`shrink-0 w-9 h-9 rounded-xl flex items-center justify-center font-heading text-sm font-bold transition-colors duration-300 ${on ? 'bg-secondary text-primary' : 'bg-secondary/10 text-secondaryDark'}`}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="flex-1 font-heading text-base md:text-lg font-bold text-primary">{it.q}</span>
              <i className={`fas fa-chevron-down text-sm text-secondaryDark transition-transform duration-300 ${on ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            <div id={`faq-panel-${i}`} className={`grid transition-all duration-500 ease-in-out ${on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
              <div className="overflow-hidden">
                <p className="px-5 md:px-6 pb-5 pl-[4.5rem] md:pl-[5rem] text-sm text-gray-600 leading-relaxed border-l-2 border-secondary ml-5 md:ml-6 mb-1">{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = email;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch { /* clipboard unavailable */ }
      ta.remove();
    }
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button type="button" onClick={copy}
      className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-bold text-gray-500 hover:border-secondary hover:text-primary hover:bg-secondary/10 transition">
      <i className={`fas ${copied ? 'fa-check text-emerald-500' : 'fa-copy'}`} aria-hidden="true" />
      {copied ? 'Email copied' : 'Copy email'}
    </button>
  );
}