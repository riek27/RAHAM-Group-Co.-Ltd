// lib/settings.ts
import { getPage, savePage } from './db';
import { revalidatePath } from 'next/cache';
import { DEFAULT_SETTINGS } from './settings-defaults';
import type { SiteSettings } from './settings-defaults';

export * from './settings-defaults';

/** The one key used for site settings — everywhere, always. */
export const SETTINGS_KEY = 'raham-settings';

function mergeDeep(base: unknown, patch: unknown): unknown {
  if (Array.isArray(base)) return Array.isArray(patch) ? patch : base;
  if (base && typeof base === 'object') {
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    if (patch && typeof patch === 'object' && !Array.isArray(patch)) {
      for (const k of Object.keys(out)) {
        if (k in (patch as Record<string, unknown>)) {
          out[k] = mergeDeep(out[k], (patch as Record<string, unknown>)[k]);
        }
      }
    }
    return out;
  }
  return typeof patch === typeof base ? patch : base;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const saved = await getPage(SETTINGS_KEY);
    if (saved && typeof saved === 'object') {
      return mergeDeep(DEFAULT_SETTINGS, saved) as SiteSettings;
    }
    return DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function saveSiteSettings(input: unknown): Promise<SiteSettings> {
  const merged = mergeDeep(DEFAULT_SETTINGS, input) as SiteSettings;
  await savePage(SETTINGS_KEY, merged);
  try { revalidatePath('/', 'layout'); } catch { /* revalidate is best-effort */ }
  return merged;
}