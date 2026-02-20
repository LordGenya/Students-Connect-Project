# OpenClaw Connection Doc — Supabase Project (uelrjlvhbqncpeqzsanc)

Use this file to connect OpenClaw (and the local Next.js app) to the existing Supabase project.

---

## 0) Supabase Project Details (Provided)
- **Project URL:** https://uelrjlvhbqncpeqzsanc.supabase.co
- **Supabase Publishable Key (provided):** sb_publishable_3ttVEBMxzDUlvJrbp5hNdA_B8f_iUw4
- **Direct Postgres Connection String (template):**
  postgresql://postgres:[YOUR-PASSWORD]@db.uelrjlvhbqncpeqzsanc.supabase.co:5432/postgres

> Note: Most Supabase client libraries use the **Project URL + Anon Key**.
> The provided key above is a “publishable” key; for typical Supabase JS usage you will usually need:
> - **Anon (public) key** for browser/client
> - **Service role key** for server-only operations (webhooks/admin tasks)
> Retrieve these from: **Supabase Dashboard → Project Settings → API**

---

## 1) What OpenClaw Should Do Right Now
### A) Fetch missing keys from Supabase Dashboard
OpenClaw should prompt the operator to copy/paste these values (or retrieve them if already available in local secrets):
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`  (aka “anon public”)
- `SUPABASE_SERVICE_ROLE_KEY`      (server-only; never expose to browser)
- `SUPABASE_DB_PASSWORD`           (the password for the postgres user)

### B) Create local environment file
Create `.env.local` at the root of the Next.js repo.

Include:

```env
# --- Supabase ---
NEXT_PUBLIC_SUPABASE_URL=https://uelrjlvhbqncpeqzsanc.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=PASTE_ANON_KEY_HERE

# Server-only (do NOT expose to browser)
SUPABASE_SERVICE_ROLE_KEY=PASTE_SERVICE_ROLE_KEY_HERE

# Optional: DB connection (server-side tools/migrations only)
SUPABASE_DB_URL=postgresql://postgres:PASTE_DB_PASSWORD_HERE@db.uelrjlvhbqncpeqzsanc.supabase.co:5432/postgres

# If you also keep password separately
SUPABASE_DB_PASSWORD=PASTE_DB_PASSWORD_HERE
```

> Keep `.env.local` out of git (ensure it is in `.gitignore`).

---

## 2) Minimal Supabase Client Setup (Next.js)

### Browser/client Supabase (public anon key)
Create `lib/supabaseClient.ts`:

```ts
import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
```

### Server Supabase (service role)
Create `lib/supabaseServer.ts`:

```ts
import { createClient } from "@supabase/supabase-js";

export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } }
);
```

Use `supabaseAdmin` only in server routes/actions (Stripe webhook, admin actions).

---

## 3) Supabase SQL Connection (Optional)
If OpenClaw uses a SQL tool or migration runner, use:

- **DB URL (full):**
  postgresql://postgres:PASTE_DB_PASSWORD_HERE@db.uelrjlvhbqncpeqzsanc.supabase.co:5432/postgres

---

## 4) Where to Run Migrations
Preferred: Supabase SQL Editor in Dashboard
- Supabase Dashboard → SQL Editor → New Query → paste migration SQL → Run

Alternative: local migration tooling
- Use `SUPABASE_DB_URL` with your preferred migration runner.

---

## 5) Storage Bucket Naming (from MVP spec)
- Create bucket: `verification_docs` (private)
- Path convention: `mentor/{mentor_id}/{filename}`

---

## 6) Sanity Test Queries (OpenClaw should run)
After migrations are applied:
1) Insert a test mentor profile as admin (or via UI).
2) Confirm public directory query only returns `is_listed=true` and `verification_status='verified'`.
3) Confirm mentor doc upload writes to `verification_docs` and is not publicly accessible.

---

## 7) Security Notes (Do Not Skip)
- Never put `SUPABASE_SERVICE_ROLE_KEY` in any client-side code or NEXT_PUBLIC variables.
- Treat DB password and service role key as secrets.
- Enable RLS and policies per the MVP brief before going live.

---

## 8) Quick Reference
- Supabase Dashboard API keys: Project Settings → API
- Postgres password: Project Settings → Database
