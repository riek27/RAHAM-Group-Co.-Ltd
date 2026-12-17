import { NextResponse } from 'next/server';
import { getPage } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const authDb = (await getPage('iweo-auth')) || {};
    
    const username = authDb.username || process.env.ADMIN_USERNAME || 'iweo-admin';
    const hasCustomPassword = !!authDb.password; 

    return NextResponse.json({
      username,
      hasCustomPassword,
    });
  } catch {
    return NextResponse.json({ 
      username: 'iweo-admin', 
      hasCustomPassword: false 
    });
  }
}