# Trustoshi MVP

Bitcoin-native reputation prototype: **Next.js 14**, **Tailwind**, **shadcn/ui**, **Framer Motion**, **PostgreSQL** (Prisma), **Redis** (optional cache), **sats-connect** for Bitcoin wallets, **wagmi + viem** on **Base / Base Sepolia** for staking and rewards UX.

## Prerequisites

- Node 20+
- Docker (for PostgreSQL and Redis locally)

## Setup

1. Copy environment variables:

   ```bash
   cp .env.example .env
   ```

2. Start Postgres and Redis:

   ```bash
   docker compose up -d
   ```

   Default ports in `.env.example` match `docker-compose.yml` (Postgres **5433**, Redis **6380**) to avoid clashes with local services. Adjust if needed.

3. Install and migrate:

   ```bash
   npm install
   npx prisma migrate dev
   npm run db:seed
   ```

4. Run the app:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command            | Description                    |
| ------------------ | ------------------------------ |
| `npm run dev`      | Next.js dev server             |
| `npm run build`    | Prisma generate + production build |
| `npm run db:seed`  | Seed demo users, tasks, data   |
| `npm run db:migrate` | Create/apply migrations     |

## Routes

- `/` — Landing (marketing + leaderboard preview)
- `/landing` — Redirects to `/`
- `/dashboard` — Wallet-aware overview
- `/leaderboard` — Category tabs, SSE stream + polling, rank-change hints, top stakers strip
- `/profile/[username]` — Public profile, achievements, history
- `/tasks` — Quest chains with unlock order, Ordinal burst on eligible completes, surprise-drop banner
- `/predictions` — Markets with Base pool depth, in-app staking API + optional on-chain vault

## Redis

If `REDIS_URL` is unset, leaderboards use an **in-memory** sorted-set fallback so the app runs without Redis.

## Base (L2)

- Default wagmi chains: **Base Sepolia** then **Base**. Use the header **Base** button (injected / Coinbase Wallet).
- `NEXT_PUBLIC_TRUST_STAKE_CONTRACT`: optional. If set, the stake panel calls `stakeOnPredictor(bytes32,bytes32)` on that contract (see `lib/contracts/trustStake.ts` — deploy a matching vault yourself). If unset, staking still updates the **in-app** prediction pool via `POST /api/predictions/[id]/stake`.

## Social proof & gamification

- Toasts fire on a timer (demo stream). Tier progress, streaks (localStorage), quest unlocks, and leaderboard SSE are wired for a sticky loop.

## Ordinals

Inscription is **not** performed on-chain in this MVP. UI and schema reserve `inscriptionId`; “Inscribe as Ordinal” shows a coming-soon toast.

## Brand assets

Reference art lives under `public/brand/` (optional hero usage).
