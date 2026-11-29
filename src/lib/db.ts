import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import { seedDatabase } from './seed';

let dbInstance: Database.Database | null = null;

function initSchema(db: Database.Database): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS profiles (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      name        TEXT    NOT NULL,
      age         INTEGER NOT NULL,
      photo       TEXT    NOT NULL,
      bio         TEXT    NOT NULL,
      city        TEXT,
      college     TEXT,
      interests   TEXT    NOT NULL
    );

    CREATE TABLE IF NOT EXISTS swipes (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      swiper_id   INTEGER NOT NULL,
      swiped_id   INTEGER NOT NULL,
      action      TEXT    NOT NULL CHECK(action IN ('like', 'pass')),
      created_at  TEXT    NOT NULL DEFAULT (datetime('now')),
      UNIQUE(swiper_id, swiped_id)
    );

    CREATE TABLE IF NOT EXISTS matches (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      user1_id    INTEGER NOT NULL,
      user2_id    INTEGER NOT NULL,
      created_at  TEXT    NOT NULL DEFAULT (datetime('now')),
      UNIQUE(user1_id, user2_id)
    );
  `);
}

export function getDb(): Database.Database {
  if (dbInstance) {
    return dbInstance;
  }

  const dataDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const dbPath = path.join(dataDir, 'coy.db');
  const db = new Database(dbPath);
  db.pragma('journal_mode = WAL');

  initSchema(db);
  seedDatabase(db, false);

  dbInstance = db;
  return db;
}

export function resetAndSeedDb(): void {
  const db = getDb();
  initSchema(db);
  seedDatabase(db, true);
}
