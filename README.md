# Bowlful Spin & Win

A "spin the wheel" campaign microsite for **Bowlful**, an invented pet food brand. It is a portfolio demo: there are no real prizes.

**Play it live: https://spin-and-win-three-delta.vercel.app**

![The landing page: a prize wheel next to the headline "Spin the wheel. Win dinner for your best friend."](docs/landing.png)

## The brief

- **Visitor:** a UK dog or cat owner, 18+, on a phone, arriving from an Instagram ad or a QR code on the pack. They give the page about 30 seconds.
- **Problem:** people expect a "spin to win" page to be spam. Speed, fun, honesty and very little typing keep them.
- **Success measure:** completed entries, counted from the site's own table. There are no analytics or tracking cookies, so there is no cookie banner.

## How it works

```
Browser                         Server (Vercel, London)           Neon Postgres (London)
form: name, email, consent ---> check the form again (Zod)
                                draw the prize
                                scramble the email (HMAC) ------> insert one row,
                                                                  refused if this email
wheel turns to the result <---- send the result            <----- already played today
```

1. The visitor enters a first name, an email and one consent tick.
2. The server checks the form, draws the prize and saves the entry.
3. The browser turns the wheel to the slice the server chose, then shows the result and a countdown to the next free spin.

## Decisions worth a look

| Decision | Why | Where |
| --- | --- | --- |
| The server picks the result and the browser only animates it | Code in the browser can be changed by the visitor, so it can't be trusted with prizes | [app/actions.ts](app/actions.ts), [lib/draw.ts](lib/draw.ts) |
| The database enforces one entry per email per day | A unique constraint still holds when two requests arrive at the same moment. A "check, then save" in code does not | [db/schema.sql](db/schema.sql), [lib/entries.ts](lib/entries.ts) |
| Emails are stored only as a keyed hash (HMAC-SHA256) | The site can recognise a repeat email without keeping the address. Names are never saved | [lib/email-hash.ts](lib/email-hash.ts) |
| `name+1@example.com` counts as `name@example.com` | One inbox gets one spin | [lib/email-hash.ts](lib/email-hash.ts) |
| A "day" is the UK calendar date | It is a UK campaign. The code also handles the clock changes | [lib/uk-date.ts](lib/uk-date.ts) |
| The odds are shown on the landing page | Honesty earns trust: 2% top prize, 8% treat bag, 20% discount code, 70% no win | [lib/prizes.ts](lib/prizes.ts) |
| Reduced motion is respected | Visitors who turn animations off get a short spin and no confetti | [components/spin-wheel.tsx](components/spin-wheel.tsx) |

**A known limit:** the site does not check that an email belongs to the visitor, because a confirmation step would slow down a 30-second visit. A real campaign would check the email when a winner claims a prize.

## Built with

Next.js (App Router), TypeScript, Tailwind CSS, Motion, Zod, Neon Postgres, Vercel.

## How AI was used

I built this with Claude Code. I set the brief and made the product decisions, and the AI wrote most of the code in small pull requests. Code reviews of those pull requests led to real fixes, such as not showing an earlier result to someone who types another person's email. The working rules are in [CLAUDE.md](CLAUDE.md).

## Run it yourself

You need Node 22 or newer, [pnpm](https://pnpm.io) and a free [Neon](https://neon.com) database.

```bash
git clone https://github.com/MahmoudAbdelati/spin-and-win.git
cd spin-and-win
pnpm install
cp .env.example .env.local   # then fill in both values; the file explains how
pnpm db:setup                # creates the table
pnpm dev                     # http://localhost:3000
```

On a slow connection, the site may fail to reach the database when it runs locally. Give Node more time to connect:

```bash
NODE_OPTIONS=--network-family-autoselection-attempt-timeout=3000 pnpm dev
```

Checks: `pnpm lint`, `pnpm typecheck` and `pnpm test:e2e`. The last one plays the whole game in a phone-sized Chrome window (Chrome must be installed), checks that a second spin is refused, and then deletes its own entry.
