import { NextResponse } from 'next/server';
import { resetAndSeedDb } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST() {
  try {
    resetAndSeedDb();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('POST /api/seed error:', error);
    return NextResponse.json(
      { error: 'Failed to seed database' },
      { status: 500 }
    );
  }
}
