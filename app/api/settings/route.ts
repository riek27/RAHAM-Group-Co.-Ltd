// app/api/admin/settings/route.ts
import { NextResponse } from 'next/server';
import { getSiteSettings, saveSiteSettings } from '@/lib/settings';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const NO_STORE = { 'Cache-Control': 'no-store, max-age=0, must-revalidate' } as const;

export async function GET() {
  try {
    const data = await getSiteSettings();
    return NextResponse.json(data, { headers: NO_STORE });
  } catch {
    return NextResponse.json({ error: 'Failed to load settings' }, { status: 500, headers: NO_STORE });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400, headers: NO_STORE });
    }
    const saved = await saveSiteSettings(body);
    return NextResponse.json({ success: true, settings: saved }, { headers: NO_STORE });
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || 'Save failed' }, { status: 500, headers: NO_STORE });
  }
}