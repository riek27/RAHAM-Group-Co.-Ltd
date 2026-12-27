'use client';
// components/company-profile/DownloadButton.tsx
import { useCallback, useState, type MouseEvent, type ReactNode } from 'react';

type Props = {
  href: string;
  fileName?: string;
  className?: string;
  title?: string;
  children: ReactNode;
};

function isBlobHost(host: string) {
  return host.endsWith('.blob.vercel-storage.com');
}

function cleanFileName(url: string, preferredName?: string) {
  let ext = '';
  let base = 'document';
  try {
    const raw = decodeURIComponent((url.split('?')[0].split('/').pop() || 'document'));
    const m = raw.match(/\.([a-zA-Z0-9]{2,6})$/);
    ext = m ? m[0] : '';
    base = ext ? raw.slice(0, -ext.length) : raw;
    base = base.replace(/^\d{10,}-/, '').replace(/-[A-Za-z0-9]{20,}$/, '');
  } catch {
    /* keep defaults */
  }

  if (preferredName && preferredName.trim()) {
    const safe = preferredName.trim().replace(/[\\/:*?"<>|]+/g, '-');
    if (ext && !safe.toLowerCase().endsWith(ext.toLowerCase())) return `${safe}${ext}`;
    return safe;
  }
  return `${base || 'document'}${ext || ''}`;
}

export default function DownloadButton({ href, fileName, className, title, children }: Props) {
  const [busy, setBusy] = useState(false);

  const handle = useCallback(
    async (e: MouseEvent<HTMLAnchorElement>) => {
      if (!href) return;
      e.preventDefault();
      if (busy) return;

      let target: URL;
      try {
        target = new URL(href, window.location.origin);
      } catch {
        window.open(href, '_blank', 'noopener,noreferrer');
        return;
      }

      const sameOrigin = target.origin === window.location.origin;
      const finalName = cleanFileName(href, fileName);

      // 1) Same-origin (/uploads/...): native download works immediately
      if (sameOrigin) {
        const a = document.createElement('a');
        a.href = target.toString();
        a.download = finalName;
        a.rel = 'noopener';
        document.body.appendChild(a);
        a.click();
        a.remove();
        return;
      }

      // 2) Cross-origin (Vercel Blob, etc.): fetch bytes → blob: URL → download
      setBusy(true);
      try {
        const res = await fetch(target.toString(), { mode: 'cors', credentials: 'omit' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const blob = await res.blob();
        const objectUrl = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = objectUrl;
        a.download = finalName;
        a.rel = 'noopener';
        document.body.appendChild(a);
        a.click();
        a.remove();

        setTimeout(() => URL.revokeObjectURL(objectUrl), 15000);
        return;
      } catch {
        // 3) Fallback: force Vercel Blob ?download=1
        if (isBlobHost(target.hostname)) {
          target.searchParams.set('download', '1');
        }
        const a = document.createElement('a');
        a.href = target.toString();
        a.download = finalName;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        document.body.appendChild(a);
        a.click();
        a.remove();
      } finally {
        setBusy(false);
      }
    },
    [href, fileName, busy],
  );

  return (
    <a
      href={href}
      onClick={handle}
      className={className}
      title={title}
      aria-busy={busy || undefined}
      aria-disabled={busy || undefined}
    >
      {busy ? (
        <>
          <i className="fas fa-circle-notch fa-spin" aria-hidden="true" /> Downloading…
        </>
      ) : (
        children
      )}
    </a>
  );
}