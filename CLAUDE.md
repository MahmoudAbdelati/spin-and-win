# Spin & Win (Bowlful demo campaign)

A demo "Spin & Win" campaign microsite for **Bowlful**, an invented pet-food brand.
A portfolio demo. Live at https://spin-and-win-three-delta.vercel.app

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
- **What "a day" means (decided 2026-12-17):** the UK calendar date (Europe/London), not UTC. Anyone anywhere can play; the result screen shows a countdown to the next free spin (UK midnight). Entries are saved in Neon.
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
Decide, build (one branch, one pull request), try to break it, run `/code-review`, fix the findings, then merge.
