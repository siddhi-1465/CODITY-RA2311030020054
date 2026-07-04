# CODITY
## Distributed Job Orchestration & Intelligence Platform

CODITY is a production-inspired distributed job scheduler with atomic PostgreSQL job claiming, concurrent workers, heartbeats, recovery, retry backoff, DLQ, execution timelines, live metrics, a worker network, Chaos Lab and failure clustering.

## Requirements
- Node.js 22+
- Docker Desktop
- npm
## Demo Video [Google drive](https://drive.google.com/file/d/1masfp2yoqkP077wUEkRomd4d35WSwJh3/view?usp=drivesdk)

## Run locally
1. Copy `.env.example` to `.env` if `.env` is missing.
2. Start infrastructure: `docker compose up -d`
3. Install packages: `npm install`
4. Generate Prisma client: `npm run db:generate`
5. Create database schema: `npm run db:migrate -- --name init`
6. Seed demo data: `npm run db:seed`
7. Start CODITY: `npm run dev`

Open `http://localhost:5173`.

Demo credentials:
- Email: `demo@codity.dev`
- Password: `codity123`

## Create demo traffic
Run `npx tsx scripts/create-test-jobs.ts`.
For 1,000 jobs run `npx tsx scripts/create-batch-jobs.ts`.
For failure clustering run `npx tsx scripts/simulate-failures.ts`.

## Spawn extra workers
Open additional terminals and run `npm run dev:worker`, or run `npx tsx scripts/spawn-workers.ts 3`.

## Architecture
Dashboard -> REST/Socket.IO API -> PostgreSQL
                               -> Redis
Workers -> atomic claim in PostgreSQL -> executor -> execution history/retry/DLQ

See `docs/` for architecture, database design, API documentation and design decisions.
