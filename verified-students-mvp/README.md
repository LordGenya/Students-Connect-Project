# Verified Students Abroad MVP

Local MVP scaffold for a verified-student mentor marketplace.

## Run locally

```bash
npm install
npm run dev
```

App runs at `http://localhost:3000`.

## Important (macOS SWC issue workaround)

This project uses webpack mode in scripts (`next dev --webpack`, `next build --webpack`) to avoid Turbopack wasm crash on this machine.

## Env setup

Copy and edit env file:

```bash
cp .env.example .env.local
```

## Supabase schema

Run SQL in Supabase SQL editor:

- `supabase/001_mvp_schema.sql`

Then create a private storage bucket:

- `verification_docs`

Path convention:

- `mentor/{mentor_id}/{filename}`

## Routes

- `/` landing
- `/mentors` live directory
- `/mentors/[slug]` mentor profile + checkout start
- `/apply` mentor application form
- `/admin` verification queue
- `/dashboard` mentor dashboard (package editing + booking actions)
- `/booking/success`
- `/review`
- `/parent-summary`
- `/resources/checklists`
- `/resources/scholarships`
- `/resources/playbooks`
- `/terms`
- `/privacy`

## Stripe wiring

Set in `.env.local`:

- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_BASE_URL`

Webhook endpoint:

- `/api/stripe/webhook`
# Students-Connect-Project
