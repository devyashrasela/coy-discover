import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { CURRENT_USER_ID } from '@/lib/constants';
import { MatchedProfile, ProfileRow } from '@/lib/types';

export const dynamic = 'force-dynamic';

interface MatchRow extends ProfileRow {
  matched_at: string;
}

export async function GET() {
  try {
    const db = getDb();
    const rows = db
      .prepare(
        `
        SELECT p.id, p.name, p.age, p.photo, p.bio, p.city, p.college, p.interests, m.created_at AS matched_at
        FROM profiles p
        INNER JOIN matches m ON (
          (m.user1_id = ? AND m.user2_id = p.id) OR
          (m.user2_id = ? AND m.user1_id = p.id)
        )
        ORDER BY m.created_at DESC
        `
      )
      .all(CURRENT_USER_ID, CURRENT_USER_ID) as MatchRow[];

    const matches: MatchedProfile[] = rows.map((row) => ({
      id: row.id,
      name: row.name,
      age: row.age,
      photo: row.photo,
      bio: row.bio,
      city: row.city,
      college: row.college,
      interests: JSON.parse(row.interests) as string[],
      matchedAt: row.matched_at,
    }));

    return NextResponse.json({ matches });
  } catch (error) {
    console.error('GET /api/matches error:', error);
    return NextResponse.json(
      { error: 'Failed to load matches' },
      { status: 500 }
    );
  }
}
