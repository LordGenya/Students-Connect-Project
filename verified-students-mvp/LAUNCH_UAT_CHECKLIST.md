# Launch UAT Checklist (Verified Students Abroad MVP)

## 1) Core navigation
- [ ] `/` loads with hero CTAs visible
- [ ] `/start` wizard works and links to filtered `/mentors`
- [ ] `/mentors` loads with cards and no console errors
- [ ] `/mentors/[slug]` opens from cards
- [ ] `/compare` loads and accepts slugs query

## 2) Mentor discovery UX
- [ ] Language filter works
- [ ] Budget filter works
- [ ] Sort: top rated / price low / newest works
- [ ] Clear button resets filters
- [ ] Rating and review counts display on mentor cards

## 3) Mentor profile trust
- [ ] Trust score appears
- [ ] Public review list appears
- [ ] Package recommendation helper appears
- [ ] Book package buttons visible and clickable

## 4) Mentor application + admin verification
- [ ] `/apply` form submits successfully
- [ ] Verification document uploads to `verification_docs`
- [ ] `/admin` loads pending mentor queue
- [ ] Approve action updates mentor to listed+verified
- [ ] Rejected mentor no longer appears publicly

## 5) Dashboard and retention
- [ ] `/dashboard` loads with mentor email
- [ ] Package update (price + deliverables) saves
- [ ] Mark booking completed updates status
- [ ] Review link opens `/review`
- [ ] Parent summary link opens `/parent-summary`

## 6) Resources and India-first features
- [ ] `/resources/checklists` loads
- [ ] `/resources/scholarships` shows urgency badges
- [ ] `/resources/playbooks` loads
- [ ] `/planner` shows readiness score changes with inputs
- [ ] Parent summary WhatsApp share button opens WA prefilled text

## 7) Final polish checks
- [ ] Mobile sticky CTA visible on landing and not blocking content
- [ ] No page feels cluttered (spacing/readability okay)
- [ ] Loading/empty states look clean
- [ ] Lint passes (`npm run lint`)
