# Coy Discover Tab

A standalone, mobile-first swipe-based discovery experience built for the **Coy SDE Intern Assignment (Part B)**.

## Tech Stack

- **Frontend:** Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS
- **Gestures & Physics:** `@use-gesture/react` + `@react-spring/web`
- **Backend:** Next.js Route Handlers
- **Database:** SQLite (`better-sqlite3`) persisted at `data/coy.db`

## Features

- **30 Seeded Profiles** with realistic Indian names, bios, cities, colleges, and interests (auto-seeded on first request)
- **Pre-seeded Incoming Likes** on select profiles so mutual matches can be demonstrated immediately
- **Tinder/Bumble-style Card Stack** with touch drag, mouse drag, LIKE/NOPE stamps, spring physics, and desktop action buttons
- **Keyboard Shortcuts:** `→` / `Enter` / `Space` (Like), `←` / `Backspace` (Pass), `Escape` (Close modal), `H` / `D` / `M` (Switch tabs)
- **Privacy Guarantee:** Incoming likes are never exposed via `/api/feed` or `/api/matches` unless mutual
- **Persistence:** All swipes and matches persist in SQLite across page reloads and server restarts

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (automatically redirects to `/discover`).

## API Endpoints

- `GET /api/feed` — Returns unswiped profiles (excluding the current user)
- `POST /api/swipe` — Records `{ profileId, action: "like" | "pass" }` and returns `{ matched, matchedProfile? }`
- `GET /api/matches` — Returns all mutual matches ordered by most recent
- `POST /api/seed` — Dev-only endpoint to reset and re-seed the database
# coy-discover
