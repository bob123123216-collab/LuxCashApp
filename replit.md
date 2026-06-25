# Cash App UI Clone

A key-gated Cash App UI simulator with admin dashboard, session tracking, and real Cash App profile lookup.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080, proxied at `/api`)
- `pnpm --filter @workspace/cashapp run dev` — run the Vite frontend (proxied at `/`)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS v4
- API: Express 5
- DB: PostgreSQL + Drizzle ORM schema (`lib/db`) + raw `pool.query` in routes
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)
- Routing: wouter (frontend)

## Where things live

- `artifacts/cashapp/src/` — React frontend
  - `components/key-gate.tsx` — auth bootstrap / key validation shell
  - `components/cash-app.tsx` — main app state machine (home/pay/success/settings/activity)
  - `components/home-screen.tsx` — Cash App green home screen with keypad
  - `components/pay-screen.tsx` — recipient search with live Cash App profile lookup
  - `components/admin.tsx` → moved to `pages/admin.tsx` — full admin UI
  - `lib/hwid.ts` — localStorage-based device fingerprint + saved key storage
  - `hooks/use-cash-profile-lookup.ts` — debounced fetch to `/api/cash-profile`
- `artifacts/api-server/src/routes/`
  - `session.ts` — `/api/session/{validate,heartbeat,payment,profile}`
  - `admin.ts` — `/api/admin/{login,logout,check,keys,...}`
  - `cash-profile.ts` — `/api/cash-profile?tag=` (scrapes cash.app)
- `lib/db/` — Drizzle schema source of truth
- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth for codegen)
- DB tables: `keys`, `activity`, `admin_sessions`

## Architecture decisions

- Key system ties a key to a single device HWID (UUID in localStorage); once locked, no other device can claim it
- Heartbeat fires every 15 s to track current screen and validate the key is still active; revoked keys get booted
- Cash App profile lookup is a server-side proxy scrape (no API key needed), cached 10 min via `Cache-Control`
- Admin auth uses a random UUID token stored in `admin_sessions` table, sent as `HttpOnly; Secure; SameSite=None` cookie
- All monetary values stored as integer cents in DB; converted to/from float at API boundary

## Product

- **Key gate** — users enter a license key to unlock the app; keys bind to one device
- **Cash App UI** — realistic home screen with balance display, keypad, avatar, pay/request flow
- **Pay screen** — search recipients by $cashtag, shows real profile photos/names from cash.app
- **Activity** — scrollable history of all payments made in the session
- **Settings** — change $cashtag, displayed balance, and profile photo
- **Admin panel** (`/admin`) — generate keys, revoke/reactivate, reset device binding, live session watcher

## Admin credentials

- Username: `Admin`
- Password: `Edwards1985.`

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Admin cookie is `SameSite=None; Secure` so it works cross-origin through the Replit proxy iframe
- `pnpm --filter @workspace/db run push` must be run after any schema changes before the API server will work
- The Cash App profile scrape returns `found: false` if the profile is private or doesn't exist — the Pay screen handles this gracefully

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
