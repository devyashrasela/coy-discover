import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { CURRENT_USER_ID } from '@/lib/constants';
import { SwipeAction } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { profileId, action } = body as {
      profileId?: number;
      action?: SwipeAction;
    };

    if (
      typeof profileId !== 'number' ||
      !Number.isInteger(profileId) ||
      profileId === CURRENT_USER_ID ||
      (action !== 'like' && action !== 'pass')
    ) {
      return NextResponse.json(
        { error: 'Invalid profileId or action' },
        { status: 400 }
      );
    }

    const db = getDb();

    const targetProfile = db
      .prepare('SELECT id, name, photo FROM profiles WHERE id = ?')
      .get(profileId) as { id: number; name: string; photo: string } | undefined;

    if (!targetProfile) {
      return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
    }

    const processSwipe = db.transaction(() => {
      db.prepare(
        `
        INSERT OR IGNORE INTO swipes (swiper_id, swiped_id, action)
        VALUES (?, ?, ?)
        `
      ).run(CURRENT_USER_ID, profileId, action);

      if (action !== 'like') {
        return { matched: false };
      }

      const mutualLike = db
        .prepare(
          `
          SELECT id FROM swipes
          WHERE swiper_id = ? AND swiped_id = ? AND action = 'like'
          `
        )
        .get(profileId, CURRENT_USER_ID) as { id: number } | undefined;

      if (!mutualLike) {
        return { matched: false };
      }

      const user1Id = Math.min(CURRENT_USER_ID, profileId);
      const user2Id = Math.max(CURRENT_USER_ID, profileId);

      db.prepare(
        `
        INSERT OR IGNORE INTO matches (user1_id, user2_id)
        VALUES (?, ?)
        `
      ).run(user1Id, user2Id);

      return {
        matched: true,
        matchedProfile: {
          id: targetProfile.id,
          name: targetProfile.name,
          photo: targetProfile.photo,
        },
      };
    });

    const result = processSwipe();
    return NextResponse.json(result);
  } catch (error) {
    console.error('POST /api/swipe error:', error);
    return NextResponse.json(
      { error: 'Failed to record swipe' },
      { status: 500 }
    );
  }
}
