'use client';

import { useRef, useState } from 'react';
import { upload } from '@vercel/blob/client';

export const inputCls =
  'w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm text-gray-800 ' +
  'placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-400 transition';

export const COLOR_OPTIONS = [
  { value: 'primary',   label: 'Blue (default)' },
  { value: 'secondary', label: 'Gold / Yellow' },
  { value: 'teal',      label: 'Teal' },
  { value: 'rose',      label: 'Red' },
  { value: 'gray',      label: 'Gray' },
];

export function Label({ children, hint }: { children: React.ReactNode; hint?: string }) {
  return (
    <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
      {children}
      {hint && <span className="ml-1.5 normal-case font-normal tracking-normal text-gray-400">{hint}</span>}
    </span>
  );
}

export function Field({ label, value, onChange, placeholder, hint, type = 'text' }: {
  label: string; value: any; onChange: (v: string) => void;
  placeholder?: string; hint?: string; type?: string;
}) {
  return (
    <div>
      <Label hint={hint}>{label}</Label>
      <input type={type} value={value ?? ''} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={inputCls} />
    </div>
  );
}

export function TextArea({ label, value, onChange, rows = 4, placeholder, hint }: {
  label: string; value: any; onChange: (v: string) => void;
  rows?: number; placeholder?: string; hint?: string;
}) {
  return (
    <div>
      <Label hint={hint}>{label}</Label>
      <textarea rows={rows} value={value ?? ''} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={`${inputCls} resize-y leading-relaxed`} />
    </div>
  );
}

export function Select({ label, value, onChange, options, hint }: {
  label: string; value: any; onChange: (v: string) => void;
  options: { value: string; label: string }[]; hint?: string;
}) {
  return (
    <div>
      <Label hint={hint}>{label}</Label>
      <select value={value ?? ''} onChange={(e) => onChange(e.target.value)} className={inputCls}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

export function Grid({ cols = 2, children }: { cols?: 2 | 3 | 4; children: React.ReactNode }) {
  const map = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 lg:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' } as const;
  return <div className={`grid gap-4 ${map[cols]}`}>{children}</div>;
}

export function SectionHeader({ title, hint, action }: { title: string; hint?: string; action?: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3 pt-2">
      <div>
        <h3 className="text-sm font-bold text-gray-800">{title}</h3>
        {hint && <p className="text-xs text-gray-500 mt-0.5">{hint}</p>}
      </div>
      {action}
    </div>
  );
}

export function InfoBanner({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-3 rounded-xl bg-blue-50 border border-blue-100 px-4 py-3">
      <i className="fas fa-circle-info text-blue-500 text-sm mt-0.5" />
      <div className="text-xs text-blue-900 leading-relaxed">{children}</div>
    </div>
  );
}

export function AddButton({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors shrink-0">
      <i className="fas fa-plus text-[10px]" /> {children}
    </button>
  );
}

export function IconBtn({ onClick, icon, title, disabled, danger }: {
  onClick: () => void; icon: string; title: string; disabled?: boolean; danger?: boolean;
}) {
  return (
    <button type="button" onClick={onClick} title={title} disabled={disabled}
      className={`w-7 h-7 rounded-md flex items-center justify-center text-[11px] transition-colors disabled:opacity-30 disabled:cursor-not-allowed ${danger ? 'text-red-500 hover:bg-red-50' : 'text-gray-500 hover:bg-gray-200'}`}>
      <i className={icon} />
    </button>
  );
}

export function ItemCard({ index, total, title, subtitle, onMoveUp, onMoveDown, onRemove, onDuplicate, children, defaultOpen }: {
  index: number; total: number; title: string; subtitle?: string;
  onMoveUp: () => void; onMoveDown: () => void; onRemove: () => void; onDuplicate: () => void;
  children: React.ReactNode; defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2.5 bg-gray-50/80 border-b border-gray-100">
        <button type="button" onClick={() => setOpen((o) => !o)} className="flex items-center gap-3 flex-1 min-w-0 text-left">
          <span className="w-6 h-6 shrink-0 rounded-full bg-blue-100 text-blue-700 text-[11px] font-bold flex items-center justify-center">{index + 1}</span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-gray-800 truncate">{title || 'Untitled'}</span>
            {subtitle && <span className="block text-[11px] text-gray-500 truncate">{subtitle}</span>}
          </span>
        </button>
        <div className="flex items-center gap-0.5 shrink-0">
          <IconBtn onClick={onMoveUp}   icon="fas fa-arrow-up"   title="Move up"   disabled={index === 0} />
          <IconBtn onClick={onMoveDown} icon="fas fa-arrow-down" title="Move down" disabled={index === total - 1} />
          <IconBtn onClick={onDuplicate} icon="fas fa-copy"      title="Duplicate" />
          <IconBtn onClick={onRemove}    icon="fas fa-trash"     title="Remove"    danger />
          <button type="button" onClick={() => setOpen((o) => !o)} className="w-7 h-7 rounded-md flex items-center justify-center text-gray-400 hover:bg-gray-200">
            <i className={`fas fa-chevron-down text-[10px] transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>
      {open && <div className="p-4 space-y-4">{children}</div>}
    </div>
  );
}

export function IconColorRow({ icon, color, onIcon, onColor }: {
  icon: string; color: string; onIcon: (v: string) => void; onColor: (v: string) => void;
}) {
  return (
    <Grid cols={2}>
      <div>
        <Label hint="Font Awesome class">Icon</Label>
        <div className="flex items-center gap-2">
          <span className="w-9 h-9 shrink-0 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600 text-sm">
            <i className={icon || 'fas fa-circle'} />
          </span>
          <input value={icon ?? ''} onChange={(e) => onIcon(e.target.value)} placeholder="fas fa-heart" className={inputCls} />
        </div>
      </div>
      <Select label="Colour" value={color} onChange={onColor} options={COLOR_OPTIONS} />
    </Grid>
  );
}

/* ── ImageField: FIXED to accept the `hint` prop ─────────── */
export function ImageField({ label, value, onChange, hint }: {
  label: string; value: string; onChange: (v: string) => void; hint?: string;
}) {
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const uploadFile = async (file: File) => {
    setBusy(true); setProgress(0); setErr(null);
    try {
      const blob = await upload(file.name, file, {
        access: 'public',
        handleUploadUrl: '/api/upload',
        contentType: file.type,
        onUploadProgress: ({ percentage }) => setProgress(Math.round(percentage ?? 0)),
      });
      onChange(blob.url);
    } catch (e: any) {
      setErr(e?.message || 'Upload failed — paste an image URL instead.');
    } finally {
      setBusy(false); setProgress(null);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div>
      <Label hint={hint || "upload or paste a path"}>{label}</Label>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="w-full sm:w-40 h-24 rounded-xl overflow-hidden bg-gray-100 border border-gray-200 shrink-0 flex items-center justify-center">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="" className="w-full h-full object-cover" />
          ) : (
            <i className="fas fa-image text-gray-300 text-2xl" />
          )}
        </div>
        <div className="flex-1 space-y-2">
          <input value={value ?? ''} onChange={(e) => onChange(e.target.value)} placeholder="/images/x.jpg or https://..." className={inputCls} />

          {busy && progress !== null && (
            <div>
              <div className="flex items-center justify-between text-[11px] font-semibold text-gray-600 mb-1">
                <span className="inline-flex items-center gap-1.5"><i className="fas fa-spinner fa-spin text-blue-600" /> Uploading…</span>
                <span className="tabular-nums">{progress}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-gray-200 overflow-hidden">
                <div className="h-full bg-blue-600 transition-all duration-150" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}

          <div className="flex items-center gap-2">
            <button type="button" disabled={busy} onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 disabled:opacity-50">
              <i className={`fas ${busy ? 'fa-spinner fa-spin' : 'fa-upload'}`} />
              {busy ? 'Uploading…' : 'Upload image'}
            </button>
            {value && !busy && (
              <button type="button" onClick={() => onChange('')} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-red-600 hover:bg-red-50">
                <i className="fas fa-xmark" /> Clear
              </button>
            )}
          </div>
          {err && <p className="text-[11px] text-red-600">{err}</p>}
          <input ref={fileRef} type="file" accept="image/*" className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) uploadFile(f); }} />
        </div>
      </div>
    </div>
  );
}

export function StringList({ items, path, setField, mutate, addString, placeholder, rows, addLabel = 'Add item', empty = '' }: {
  items: string[]; path: string; setField: any; mutate: any; addString: any;
  placeholder?: string; rows?: number; addLabel?: string; empty?: string;
}) {
  const arr = Array.isArray(items) ? items : [];
  const getArr = (d: any) => {
    const parts = path.split('.'); let cur = d;
    for (let i = 0; i < parts.length - 1; i++) { if (!cur[parts[i]]) cur[parts[i]] = {}; cur = cur[parts[i]]; }
    if (!Array.isArray(cur[parts[parts.length - 1]])) cur[parts[parts.length - 1]] = [];
    return cur[parts[parts.length - 1]];
  };
  const remove = (i: number) => mutate((d: any) => { getArr(d).splice(i, 1); });
  const move = (i: number, dir: number) => mutate((d: any) => { const a = getArr(d); const j = i + dir; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; });
  const dup = (i: number) => mutate((d: any) => { const a = getArr(d); a.splice(i + 1, 0, a[i]); });

  return (
    <div className="space-y-2">
      {arr.length === 0 && <p className="text-xs text-gray-400 italic">{empty || 'Nothing here yet.'}</p>}
      {arr.map((val, i) => (
        <div key={i} className="flex items-start gap-2">
          <span className="w-6 h-6 mt-1.5 shrink-0 rounded-full bg-gray-100 text-gray-500 text-[11px] font-bold flex items-center justify-center">{i + 1}</span>
          {rows && rows > 1 ? (
            <textarea rows={rows} value={val ?? ''} onChange={(e) => setField(`${path}[${i}]`, e.target.value)} placeholder={placeholder} className={`${inputCls} resize-y leading-relaxed`} />
          ) : (
            <input value={val ?? ''} onChange={(e) => setField(`${path}[${i}]`, e.target.value)} placeholder={placeholder} className={inputCls} />
          )}
          <div className="flex items-center gap-0.5 shrink-0 mt-1">
            <IconBtn onClick={() => move(i, -1)} icon="fas fa-arrow-up" title="Move up" disabled={i === 0} />
            <IconBtn onClick={() => move(i, 1)} icon="fas fa-arrow-down" title="Move down" disabled={i === arr.length - 1} />
            <IconBtn onClick={() => dup(i)} icon="fas fa-copy" title="Duplicate" />
            <IconBtn onClick={() => remove(i)} icon="fas fa-trash" title="Remove" danger />
          </div>
        </div>
      ))}
      <AddButton onClick={() => addString(path, '')}>{addLabel}</AddButton>
    </div>
  );
}