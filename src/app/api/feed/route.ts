import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { CURRENT_USER_ID } from '@/lib/constants';
import { Profile, ProfileRow } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const db = getDb();
    const rows = db
      .prepare(
        `
        SELECT id, name, age, photo, bio, city, college, interests
        FROM profiles
        WHERE id != ?
          AND id NOT IN (
            SELECT swiped_id FROM swipes WHERE swiper_id = ?
          )
        ORDER BY RANDOM()
        `
      )
      .all(CURRENT_USER_ID, CURRENT_USER_ID) as ProfileRow[];

    const profiles: Profile[] = rows.map((row) => ({
      ...row,
      interests: JSON.parse(row.interests) as string[],
    }));

    return NextResponse.json({ profiles });
  } catch (error) {
    console.error('GET /api/feed error:', error);
    return NextResponse.json(
      { error: 'Failed to load feed' },
      { status: 500 }
    );
  }
}
