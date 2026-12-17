import { NextResponse } from 'next/server';
import { getPage, savePage } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { currentPassword, newUsername, newPassword, confirmPassword } = body;

    // 1. Get current valid credentials (DB first, then env)
    const authDb = (await getPage('iweo-auth')) || {};
    const validUsername = authDb.username || process.env.ADMIN_USERNAME || 'iweo-admin';
    const validPassword = authDb.password || process.env.ADMIN_PASSWORD || 'Iweo2026';

    // 2. Verify current password
    if (currentPassword !== validPassword) {
      return NextResponse.json(
        { success: false, error: 'Incorrect current password.' },
        { status: 401 }
      );
    }

    // 3. Prepare new credentials
    let newDbData = { ...authDb };
    let usernameChanged = false;
    let passwordChanged = false;

    if (newUsername && newUsername.trim() !== validUsername) {
      newDbData.username = newUsername.trim();
      usernameChanged = true;
    }

    if (newPassword) {
      if (newPassword !== confirmPassword) {
        return NextResponse.json(
          { success: false, error: 'New passwords do not match.' },
          { status: 400 }
        );
      }
      newDbData.password = newPassword;
      passwordChanged = true;
    }

    if (!usernameChanged && !passwordChanged) {
      return NextResponse.json(
        { success: false, error: 'No changes were made.' },
        { status: 400 }
      );
    }

    // 4. Save to database (overrides .env for future logins)
    await savePage('iweo-auth', newDbData);

    return NextResponse.json({
      success: true,
      username: newDbData.username || validUsername,
      usernameChanged,
      passwordChanged,
    });

  } catch (error: any) {
    console.error('[change-credentials] error:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Server error' },
      { status: 500 }
    );
  }
}