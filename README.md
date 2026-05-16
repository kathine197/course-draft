# Minimal Draft Course CMS (Next.js)

Local-only draft CMS with:
- PostgreSQL
- Prisma ORM
- Course CRUD
- Lesson CRUD
- Draft/Published status
- Simple dashboard
- TailwindCSS

## Setup

1. Install deps:
   ```bash
   npm install
   ```
2. Copy env and update DB URL:
   ```bash
   cp .env.example .env
   ```
3. Run Prisma migration + client generate:
   ```bash
   npm run prisma:migrate -- --name init
   ```
4. Start dev server:
   ```bash
   npm run dev
   ```

## Notes
- Intended for local development only.
- No auth is included.
