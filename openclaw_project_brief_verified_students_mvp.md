# OpenClaw Brief — Verified Students Abroad (India-First) MVP
**Purpose:** Provide OpenClaw everything needed to (1) generate the landing page, (2) set up Supabase backend (DB + storage + RLS), and (3) start a simple local platform (Next.js) with paid video-call bookings.

---

## Part A — “SYSTEM PROMPT” Instruction for OpenClaw (copy/paste as-is)

You are OpenClaw, my personal assistant. Your task is to help me build an MVP platform: a high-trust directory + paid booking layer where **verified students currently abroad** (mentors) offer **paid 1:1 video calls** to **aspiring students in India** (applicants). The MVP must be simple: **video calls only**, no in-app chat, no Upwork-style complexity. Focus on fast time-to-live and clean architecture.

### Product Concept
- **Supply:** Verified students abroad (mentors) create profiles.
- **Demand:** Aspiring students in India browse mentors and book paid video calls.
- **Core transaction:** Paid booking for a video call (20 min / 60 min packages).
- **Differentiator:** “Verified students only” (manual verification in MVP).
- **No chat** in MVP. (Chat moderation + abuse + complexity is avoided.)
- **Calls** happen via an external booking URL per mentor (Calendly/Cal.com/Google Meet), or later via integrated scheduling.

### MVP Goals (Must-Haves)
1) Mentor signup/login and profile creation
2) Mentor uploads verification documents (stored privately)
3) Admin reviews and approves/rejects mentors
4) Public directory lists only approved mentors
5) Applicant can browse mentors and pay to book a call
6) Booking record saved and marked confirmed after payment
7) Applicant can submit a rating/review after call

### Explicit Non-Goals (Do NOT build yet)
- In-app chat/messaging
- Escrow/milestones/contracts
- Automated dispute systems beyond basic statuses
- Complex recommendation/search ranking
- Multi-tenant org features

### Pricing (MVP Defaults)
- **20-min Intro:** ₹499–₹999
- **60-min Deep Dive:** ₹1,499–₹3,999
Store amounts as integers (smallest currency unit optional; decide once and be consistent).

### Call Scheduling (MVP Choice)
Use **mentor-provided external booking URL** (fastest). The platform stores bookings + payment confirmations. The directory profile includes a “Book a call” button that goes through payment first, then reveals/redirects to the mentor booking URL.

### Trust / Verification
- Mentors must be “verified” to be listed.
- Verification in MVP is manual: mentor uploads proof (student ID/enrollment letter/etc.), admin approves.
- Add clear disclaimers: mentors share personal experience, not legal/immigration advice, no guarantees.

### Pages / Routes (MVP)
Public:
- `/` Landing
- `/mentors` Directory listing + simple filters
- `/mentors/[slug]` Mentor profile
- `/terms`, `/privacy`

Mentor:
- `/apply` Mentor onboarding form (requires login)
- `/dashboard` Mentor dashboard (basic: profile status + bookings list)

Admin:
- `/admin` Verification queue + approve/reject + bookings overview

### Core Data (Supabase)
Implement the following tables:
- `profiles` (user identity + role)
- `mentors` (mentor profile details + listing/verification flags)
- `mentor_verification_documents` (doc metadata + storage path)
- `bookings` (applicant booking record + payment fields)
- `reviews` (post-call rating + comment)
- optional `admin_actions` (audit trail)

Use Supabase Storage:
- private bucket `verification_docs` for uploaded mentor docs

### Auth & Roles
- Use Supabase Auth for mentor/admin.
- Applicants can book without creating an account (MVP). Capture applicant name + email in booking.
- Admin role set manually in `profiles.role = 'admin'`.

### Security (RLS)
Enforce:
- Only verified + listed mentors are publicly readable.
- Mentors can only edit their own records.
- Verification docs: mentors upload/read only theirs; admins can read all.
- Bookings: mentors can read bookings tied to them; admins read all; public can insert booking record.
Harden later, but implement reasonable RLS now.

### Payment Flow (Stripe)
- Use Stripe Checkout.
- Create a Checkout Session server-side for the booking.
- Save `stripe_checkout_session_id` (or payment intent) in `bookings`.
- Implement Stripe webhook to mark booking `confirmed` on successful payment.
- After confirmation, show “Next steps” including the mentor’s external booking URL.

### Deliverables You Must Produce
1) Landing page copy + section layout (simple, conversion-focused)
2) Supabase SQL migration(s): tables + enums/constraints + RLS policies
3) Storage bucket plan + access rules
4) Next.js app skeleton: routes, components, server actions/API routes for Stripe
5) A seed script/data plan with 10 sample mentors for testing

### Style & Simplicity Requirements
- Keep features minimal and reliable.
- Prefer boring, stable choices over clever ones.
- Avoid over-engineering. One repo, one app, clean structure.
- Use clear naming and comments in code.

---

## Part B — Implementation Checklist as a “Single Source of Truth”
Use this checklist to build locally (Next.js + Supabase + Stripe). Keep it minimal, but complete.

### 1) Repo + Stack
- **Frontend/App:** Next.js (App Router) + TypeScript
- **DB/Auth/Storage:** Supabase
- **Payments:** Stripe Checkout + webhooks
- **Styling:** Tailwind (optional)

### 2) Environment Variables
Create `.env.local` with:
- `NEXT_PUBLIC_SUPABASE_URL=...`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY=...`
- `SUPABASE_SERVICE_ROLE_KEY=...` (server-only usage)
- `STRIPE_SECRET_KEY=...`
- `STRIPE_WEBHOOK_SECRET=...`
- `NEXT_PUBLIC_BASE_URL=http://localhost:3000` (or prod URL)

### 3) Supabase Schema (Tables & Fields)

#### Table: `profiles`
- `id` uuid pk (auth.users.id)
- `role` text CHECK IN ('mentor','admin')
- `full_name` text
- `email` text
- `created_at` timestamptz default now()

#### Table: `mentors`
- `id` uuid pk references profiles(id)
- `slug` text unique
- `headline` text
- `bio` text
- `country` text
- `city` text
- `university` text
- `program` text
- `degree_level` text CHECK IN ('bachelors','masters','language_school','other')
- `field_of_study` text
- `years_abroad` int
- `languages` text[] (or text)
- `topics` text[] (or text)
- `part_time_job` text
- `price_20min` int
- `price_60min` int
- `booking_url` text
- `verification_status` text CHECK IN ('draft','pending','verified','rejected')
- `verification_level` int default 0
- `is_listed` boolean default false
- `created_at` timestamptz default now()
- `updated_at` timestamptz default now()

#### Table: `mentor_verification_documents`
- `id` uuid pk default gen_random_uuid()
- `mentor_id` uuid references mentors(id)
- `doc_type` text
- `storage_path` text
- `created_at` timestamptz default now()

#### Table: `bookings`
- `id` uuid pk default gen_random_uuid()
- `mentor_id` uuid references mentors(id)
- `applicant_name` text
- `applicant_email` text
- `call_type` text CHECK IN ('20min','60min')
- `amount` int
- `currency` text default 'INR'
- `status` text CHECK IN ('pending_payment','confirmed','completed','cancelled','refunded','no_show')
- `scheduled_at` timestamptz null
- `notes` text
- `stripe_checkout_session_id` text
- `stripe_payment_intent_id` text null
- `created_at` timestamptz default now()

#### Table: `reviews`
- `id` uuid pk default gen_random_uuid()
- `booking_id` uuid references bookings(id)
- `mentor_id` uuid references mentors(id)
- `rating` int CHECK (rating between 1 and 5)
- `comment` text
- `created_at` timestamptz default now()

#### Optional Table: `admin_actions`
- `id` uuid pk default gen_random_uuid()
- `admin_id` uuid references profiles(id)
- `mentor_id` uuid
- `action` text CHECK IN ('approved','rejected')
- `reason` text
- `created_at` timestamptz default now()

### 4) Supabase Storage
Bucket: `verification_docs` (private)
Path convention: `mentor/{mentor_id}/{filename}`

### 5) RLS Policies (MVP)
Implement RLS for key tables:

**mentors**
- Public SELECT: only where `is_listed = true` AND `verification_status='verified'`
- Mentor INSERT/UPDATE: only where `id = auth.uid()`
- Admin SELECT/UPDATE: if `profiles.role='admin'`

**mentor_verification_documents**
- Mentor INSERT: mentor can add docs where `mentor_id = auth.uid()`
- Mentor SELECT: only their docs
- Admin SELECT: all

**bookings**
- Public INSERT allowed (create booking)
- Mentor SELECT allowed where `mentor_id = auth.uid()`
- Admin SELECT all
- Updates to status should happen server-side (service role) via webhook/admin actions.

**reviews**
- Public INSERT allowed (guard in app: only for confirmed/completed booking)
- Public SELECT optional; keep public reviews visible on mentor profiles if desired

### 6) Next.js Routes & Key Files

#### Public
- `app/page.tsx` — Landing page
- `app/mentors/page.tsx` — Directory list + basic filters
- `app/mentors/[slug]/page.tsx` — Mentor profile (public view)

#### Auth / Mentor
- `app/login/page.tsx` — Sign in/up (Supabase Auth UI or custom)
- `app/apply/page.tsx` — Mentor onboarding form (requires auth)
- `app/dashboard/page.tsx` — Mentor dashboard (profile status + bookings)

#### Admin
- `app/admin/page.tsx` — Verification queue + approve/reject + bookings

#### API / Server
- `app/api/stripe/checkout/route.ts` — Create Stripe Checkout Session
- `app/api/stripe/webhook/route.ts` — Stripe webhook to confirm bookings

#### Shared
- `lib/supabaseClient.ts` — browser client
- `lib/supabaseServer.ts` — server client (service role where necessary)
- `lib/stripe.ts` — stripe instance
- `components/MentorCard.tsx`, `components/Filters.tsx`, etc.

### 7) MVP UI Components
- Mentor card: photo placeholder, headline, destination, price, verified badge
- Filter bar: country, city, degree level, price range (simple)
- Mentor profile: bio, topics, languages, “Book 20 min” / “Book 60 min”

### 8) Booking Flow (Simple)
1) Applicant clicks “Book 20 min” or “Book 60 min”
2) App creates `bookings` row with `status='pending_payment'`
3) Server creates Stripe Checkout Session with metadata containing `booking_id`
4) Applicant pays → Stripe calls webhook
5) Webhook marks booking `confirmed`
6) Success page shows mentor’s `booking_url` and a checklist: what to prepare for the call

### 9) Admin Verification Flow
- Admin sees mentors where `verification_status='pending'`
- Admin clicks Approve:
  - set `verification_status='verified'`
  - set `is_listed=true`
  - optionally set `verification_level=2`
  - log `admin_actions`
- Reject:
  - set `verification_status='rejected'`
  - keep `is_listed=false`
  - log reason

### 10) Landing Page Copy Requirements
Landing page must include:
- Hero with 2 CTAs: “Find a Student” and “Become a Verified Mentor”
- How it works (3 steps)
- Verification/trust section
- Popular corridors (placeholder)
- FAQ (no legal advice, refunds, verification)
- Footer with terms/privacy

---

## Part C — “First Build” Task List (Ordered)
1) Create Supabase project + run SQL migrations (tables + RLS)
2) Create storage bucket `verification_docs` (private) + policies
3) Create Next.js app skeleton + env vars
4) Build public landing + directory + mentor profile pages
5) Build mentor apply form + doc upload to storage
6) Build admin page for approvals
7) Integrate Stripe Checkout + webhook confirmation
8) Add reviews form after call (simple)
9) Seed 10 mentors for testing and QA the full flow

---

## Part D — Seed Data (10 Example Mentors)
Create 10 mentors with varying:
- destination country/city (Germany/Canada/UK mix)
- degree level (mostly masters)
- universities/programs
- prices (range)
- topics (visa experience, housing, budgeting, part-time job, culture shock)
All must be `verified` and `is_listed=true` for testing.

---

## Notes / Constraints
- Keep everything simple and functional.
- No in-app chat.
- Verification is manual for MVP.
- Calls happen via external booking URL per mentor.
- Disclaimers must be visible: “experience sharing, not legal advice.”
