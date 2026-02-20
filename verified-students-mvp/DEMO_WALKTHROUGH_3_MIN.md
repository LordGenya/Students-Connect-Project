# 3-Minute Demo Walkthrough (Exact Click Path)

## Pre-demo setup (60s)
1. Run SQL in Supabase SQL Editor:
   - `supabase/007_demo_seed_bookings_reviews.sql`
2. Start app:
   - `npm run dev`
3. Open:
   - `http://localhost:3000`

---

## Demo script (3 minutes)

### 0:00–0:30 — Hook
- Open `/`
- Say:
  - "This is an India-first platform where students can book verified mentors abroad for practical guidance."
  - "Notice the fast entry points: Match Wizard, Browse Mentors, and trust signals."

### 0:30–1:05 — Smart discovery flow
- Click **60s Match Wizard** (`/start`)
- Set:
  - Language: Hindi
  - Budget: 1200
  - Goal: Profile/SOP support
- Click **See my mentor shortlist**
- On `/mentors`, show:
  - language + budget filters
  - **Top rated** sort
  - rating stars and review counts

### 1:05–1:45 — Mentor trust + package depth
- Open one mentor profile (`/mentors/[slug]`)
- Say:
  - "Each mentor has visible trust indicators: verification, trust score, public reviews."
  - "We moved from time-only calls to outcome packages."
- Show package recommendation helper (goal + budget), then package cards.

### 1:45–2:15 — Post-booking and parent fit
- Open `/booking/success?bookingId=b1000000-0000-0000-0000-000000000001`
- Say:
  - "After payment, the student is routed to mentor scheduling and can upsell into parent assurance."
- Open `/parent-summary`
- Show **Share on WhatsApp** button.

### 2:15–2:45 — Mentor ops view
- Open `/dashboard`
- Enter mentor email from seed data (example: `aarav@example.com`) and click **Load**
- Show:
  - editable package pricing/deliverables
  - bookings list
  - mark completed
  - review link
  - scholarship deadline urgency badges

### 2:45–3:00 — Close strong
- Say:
  - "This MVP already handles discovery, trust, package monetization, mentor ops, and retention loops."
  - "Next step is production-hardening + real payment rollout + go-to-market acquisition."

---

## Optional backup links (if anything glitches)
- `/mentors`
- `/compare?slugs=aarav-berlin-tu,ishita-toronto-uoft,ananya-london-kings`
- `/resources/scholarships`
- `/review`
