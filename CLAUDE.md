# Spin & Win (Bowlful demo campaign)

A demo "Spin & Win" campaign microsite for **Bowlful**, an invented pet-food brand.
Portfolio piece for a part-time front-end + AI-tooling role at a UK campaign agency.
**Live by Friday 2026-12-18.** If late: cut features, not the date.

## The brief (decided 2026-12-16)
- **Visitor:** UK dog or cat owner, 18+, on a phone. Arrives from an Instagram ad or a QR code on the pack. Gives the page ~30 seconds.
- **Problem:** visitors arrive expecting a spammy "spin the wheel" page and trust it very little. What keeps them is **speed, fun and joy, a chance of a gift, all free, with as little typing as possible**.
- **Outcome (one number):** completed entries (visitors who reach a result screen), counted from our own table. No analytics tool, no tracking cookies, so no cookie banner.

## Design principles (from the problem)
1. **Earn trust fast:** clear "Demo, no real prizes" notice, who runs it, plain-words privacy note ("we keep a scrambled email and your prize, nothing else"), no tricks, no hidden ticks.
2. **Fast:** small page, few fonts and images, works on a slow phone connection.
3. **Fun:** a lively wheel, playful but not casino-like.
4. **Little typing:** first name, email, one consent tick. Nothing else.

## Decisions
- **Brand and style:** Bowlful, bright and playful. Cream background, tomato red and sunny yellow, chunky rounded font, paw-print confetti. Logo and prizes are invented.
- **Layout:** one page whose steps swap in place (landing, form, wheel, result, share), plus a `/terms` page. Mobile first.
- **Prizes and odds (fixed, in one config file):** 2% "A year of Bowlful" · 8% treat bag · 20% "15% off" code · 70% "Not this time". The wheel has 6 segments.
- **Wheel slices (decided 2026-12-17):** Year · Not this time · Treat bag · Not this time · 15% off · Not this time. Equal sizes; the odds are shown on the landing page and the server decides.
- **What "a day" means (decided 2026-12-17):** the UK calendar date (Europe/London), not UTC. Anyone anywhere can play; the result screen shows a countdown to the next free spin (UK midnight). Two PRs today: A = wheel + server draw, B = save entries in Neon (a new `spin-and-win` database in Vercel Storage, not Facturo's).
- **Stretch / cut-if-late:** daily prize stock in the database.

## Rules
- Stack: Next.js App Router, TypeScript, Tailwind, Motion, Zod, Neon Postgres, Playwright, Vercel. pnpm, Git Bash.
- **The server decides win or lose.** The browser only animates the wheel to the result the server sends.
- **One entry per email per day**, enforced by a unique constraint on `(email_hash, entry_date)`.
- Entry is free, 18+. The consent tick means "I'm 18+ and agree to the demo terms and privacy note". It is not consent to marketing.
- **Minimal data:** the name is shown on screen only and never saved. The email is saved only as a keyed hash (HMAC with a secret from `.env`). Saved fields: email hash, date, prize, consent, created_at.
- Secrets only in `.env*` files, which Git ignores. Validate input with Zod in the browser **and** on the server.
- Claude writes the code and runs routine Git (branch, commit). **Mahmoud approves every merge.** Ask before creating the GitHub repo or deploying.

## Loop per feature
Decide (20 min) → Build (one branch, one pull request) → Break it (20 min) → Review (`/code-review` + Mahmoud reads the PR) → Mahmoud merges → Defend it (30 min, 5 interview questions, defense card) → Change it (20 min, without AI).

## Schedule
- **Wed 12-16:** Decide, project setup, landing page, entry form with validation. No wheel, no database.
- **Thu 12-17:** spin animation, server-side draw, entries saved in Neon.
- **Fri 12-18:** result screens, share, mobile polish, Playwright test, deploy, README.

## Today's tasks (Wed 12-16)
- [x] Decide: brief, brand, layout, prizes
- [x] `git init`, create the Next.js app with pnpm (TypeScript, Tailwind, App Router, ESLint), check `.gitignore` covers `.env*`, first commit on `main`
- [x] Branch `feat/landing-and-form`
- [x] Theme: Bowlful colors and font, invented logo (simple SVG)
- [x] Landing step: hero, "how it works" in 3 steps, prize list, demo notice, Play button
- [x] Entry form step: first name, email, consent tick. Shared Zod schema, inline errors, accessible labels, big tap targets
- [x] Server check of the form with the same Zod schema (returns ok or errors; nothing saved yet)
- [x] `/terms` page (demo terms and privacy note)
- [x] Check at 375px width (phone) and on desktop; lint and typecheck pass
- [x] Commit; Mahmoud reviews and approves the merge to `main` (PR #1 merged 2026-12-16)
- [ ] Break it, Defend it, Change it
