# Saytica Eval Console

A Next.js (App Router) full-stack application built for the Saytica Software Developer Intern Take-Home Task.

## Features Built
1. **Model Leaderboard**: Displays AI models fetched from the backend (SQLite via Prisma). Sortable by all columns with proper `null` handling.
2. **Task Board**: 
   - **Annotator Role**: View tasks organized by status and move tasks forward (`pending` → `in_progress` → `done`).
   - **Client Role**: View real-time progress statistics via a read-only animated dashboard.
3. **Design**: Modern dark-mode aesthetic with glassmorphism components, Tailwind CSS v4, and Framer Motion micro-animations.

## Requirements Checklist
- [x] Small web app (Next.js App Router).
- [x] Backend integration (Next.js API Routes + Prisma SQLite).
- [x] Screen 1: Sortable Leaderboard.
- [x] Screen 2: Task Board with Role Toggle.
- [x] Annotator updates saved through the backend.
- [x] Client sees read-only summary.

## How to Run on Linux

### Prerequisites
- [Node.js](https://nodejs.org/en/) 18+ installed
- `npm` or `pnpm` installed

### Setup Instructions

1. **Clone the repository** (or navigate to this directory)
   ```bash
   # cd into this directory
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Database Setup**
   This app uses SQLite for a simple, zero-config backend persistence layer.
   ```bash
   # Generate Prisma client and push the schema
   npx prisma generate
   npx prisma db push

   # Seed the database with the provided models.json and tasks.json
   npx tsx prisma/seed.ts
   ```

4. **Run the Development Server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

5. **Open in Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Design Decisions
- **Next.js API Routes**: Chose to use Next.js built-in Route Handlers to keep the "backend" coupled in one monorepo for easier deployment, rather than a separate Express server.
- **SQLite + Prisma**: The easiest way to persist data and meet the "served from your backend" requirement without requiring the evaluator to configure PostgreSQL or MongoDB locally.
- **Framer Motion & Glassmorphism**: To create an interface that feels highly modern, responsive, and visually striking, adhering to premium design standards.
- **Data Handling**: `null` values in `models.json` are rendered as "n/a" and handled defensively during sorting to ensure robust user experience. Invalid task statuses are defaulted to `pending`.
