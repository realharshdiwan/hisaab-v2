# Hisaab

**Mobile-first bill splitter & UPI ledger** for Indian flats, trips, friend circles, and group outings.

## Key Features

- **Integer-Paise Arithmetic**: Stores and splits all money in integer paise (`₹100.50` = `10050`), distributing remainders deterministically so net balances always sum to `0`.
- **Flexible Splits**: Quick Split (`Equal`, `Exact ₹`, or `Shares` weights), decoupled `Paid by` vs consumers, and itemized grocery/delivery bills with proportional or equal tax/delivery allocation.
- **Greedy Debt Simplification**: Computes net positions across the room and outputs the minimum set of UPI transfers (`simplifyDebts`).
- **4-Digit Seat PIN Security**: Each member unlocks their seat with a 4-digit PIN. PINs are hashed with `scrypt` on the server, verification is rate-limited, and seats get revocable session tokens.
- **Invite-Link Privacy**: Group data is only returned when the caller has a 128-bit invite key or a valid seat token. There is no public directory of groups.
- **Two-Step UPI Settlement & App Redirects**: Opens GPay, PhonePe, Paytm, BHIM, generic `upi://pay`, or scannable UPI QR codes, marks transfers pending when paid, and clears balances only once the receiver confirms receipt.
- **Real-Time Sync**: Live WebSocket updates scoped to one group and authorized by the same invite key or seat token.
- **Honest Offline Behaviour**: The app keeps a read-only local snapshot so you can view the last synced group. Changes require a connection; there is no silent local-only write queue.

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide Icons, `qrcode`, `vite-plugin-pwa`
- **Backend**: Express, Node.js, WebSockets (`ws`), Zod validation
- **Storage**: Supabase Postgres (recommended) or a local JSON file for development

## Getting Started

**Prerequisites:** Node.js 20+

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env` from `.env.example` and choose a store:
   - **Supabase (recommended):** create a project, run `supabase/migrations/0001_init.sql` in the SQL editor, then set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
   - **Local JSON:** set `HISAAB_STORE=json` and optionally `HISAAB_DATA_DIR`.
3. Start the development server (Express + Vite + WebSocket):
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000`.

The app supports both a single Node server (Express + Vite + WebSockets) and Vercel serverless functions (`api/[...route].ts` + `vercel.json`) with automatic polling fallback.

## Scripts

- `npm run dev` — Run full-stack dev server on `http://localhost:3000`
- `npm test` — Run unit tests (`tsx --test src/lib/ledger.test.ts`)
- `npm run lint` — TypeScript check (`tsc --noEmit`)
- `npm run build` — Build production client bundle into `dist/`
- `npm start` — Serve production build with `NODE_ENV=production` (run `npm run build` first)

## Production notes

- **Vercel / Serverless:** `vercel.json` routes `/api/*` to `api/[...route].ts` and serves the built SPA from `dist/`. Configure `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in Vercel environment variables for persistent storage across function invocations (without Supabase, serverless functions fall back to ephemeral `/tmp` storage). The client automatically switches from WebSockets to polling when deployed on serverless hosts.
- **Node host (Render, Railway, Fly.io, VPS):** Run `npm run build && npm start` for long-lived WebSocket support alongside `/api/*`.
- Set `TRUST_PROXY=1` when behind a reverse proxy so PIN rate limiting sees the real client IP.
- Sessions expire after `SESSION_TTL_DAYS` (default 30). Changing a PIN revokes that member's other sessions.
- The server never exposes PIN hashes, invite keys, or service-role credentials to the browser.
