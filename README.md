# Private Golf Coaching Booking Website — "Yardage Book" Starter

A finished, premium booking website for a private golf coach who teaches one golfer at a time, ready
to make your own with Claude Code and publish on Hostinger. It ships as **Lowpoint Golf Coaching**, a
fictional coach on the teaching tee of a public range in East Dallas:

- a one-page website built like a **yardage book**: cream card stock, petrol-green bands, slab-serif
  headings, figures set in a mono like a scorecard, and one pin-flag yellow. A first screen with the
  headline ("One golfer. One coach. *One bay.*") and **Book a lesson** on a **yardage-book spread** — the
  facing page draws the hole, with the live facts as its notes (the first lesson's length and fee,
  lessons from the lowest fee, open now) and the swing photo taped in as a narrow print;
  **where are your shots going?** — six answers (off the tee, into the green, around the green, on the
  green, my distances, just starting) on a petrol band; each redraws a hole diagram to show where the
  trouble is and names the lesson that fits, with its live length and fee (Book writes the answer into
  the note); **lessons & fees** set as a scorecard; how a lesson goes, as a routine; the teaching tee
  as a drawn plan of the range (where to park, check in, the bay, the practice green); short questions
  (sample policies, labelled); booking as one row of a scorecard with the button as the flag; the hours
  as a scorecard beside the address; a scorecard strip as the footer — from 320 px phones to ultrawide;
- online booking — **one lesson per booking** (one golfer, one kind of lesson), a day and time, contact
  details and an optional note, and an emailed 6-digit code;
- the owner dashboard at `/admin/` — lessons, services and fees, hours and closures, email health,
  and the website's own text, photos and accent colour.

The look — *Yardage Book*: card-stock paper and petrol-green bands, one pin-flag yellow
(owner-editable) that carries dark ink; Zilla Slab for headings, Public Sans for reading, Azeret Mono
for figures and labels; one ornament, the green — contour rings round a pin and flag.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine)
**2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then manage it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser — nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in
[`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your coaching. Claude edits a short list of files
(name, city, words, colours) — the booking system, the dashboard and the layout stay as they are.

Lessons, fees, hours and contact details are **not** code: you set them in the dashboard once the
booking backend is connected. The page reads each lesson's kind from the words in its name (start
here · lesson · long game · short game · putting · distances · juniors — see `CUSTOMIZE.md`). **Your
own photographs** go in the dashboard → Website. Each sample photo stays labelled "Sample photo" until
you replace it. Teaching qualifications, memberships, playing record and years of coaching are yours
to add if they are true: the starter invents none, and it never shows a review, a testimonial or a
result it doesn't have.

**A booking is one lesson on the tee.** The booking engine books single appointments on one calendar
— one coach, one golfer, one kind of lesson, in person at one address. There are no group clinics,
on-course playing lessons, packages or memberships: a regular golfer books each lesson. The site
promises no score, handicap or distance, and it sells no clubs — equipment is talked about in person.
The booking form asks only for a name, an email and a phone number; for a golfer under 18 a parent or
guardian books. The engine does not take payments or deposits, meet you at another location or
schedule several coaches (see *What the engine does not do* in `CLAUDE.md`).

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you
exactly what is left for you to do (your dashboard login and the two email secrets). Full steps:
the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or
`node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in
Hostinger — the Resend key lives only in Supabase's Edge Function secrets.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it
(Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The coaching business's name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and photos |
| `src/styles/tokens.css` | The design's colours, type and spacing (one file); `DESIGN.md` explains the system |
| `src/components/` | The website (`Hero` (the spread: the drawn hole and its notes, the headline, the taped print), `Print` (a taped print), `Shots` (where are your shots going?) with `Hole` (the hole diagram), `Services` (the scorecard), `Method`, `Tee`, `GoodToKnow`, `Visit`…), the ornament pieces (`Green.tsx` — the green and section labels, `Mark.tsx`, `Emphasis.tsx`) and the booking flow (`src/components/booking/`) |
| `src/lib/preset.ts` | The sample lessons and hours used by preview mode and offered in a new dashboard |
| `src/lib/services.ts` | How lessons find their kind (by the words in their names), how the page's words find a lesson, "Good for:", lengths and fees |
| `src/lib/zone.ts` | Which part of the hole an answer points to (tee, approach, around the green, green, distances, whole hole) |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data — used only by `dev:demo` / `build:demo`; a normal build contains none of it |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md` | The Pexels photos (Pexels License), credited file by file |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists — http://localhost:5404
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed — see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi).
Photographs and other third-party assets keep their own terms, listed in [`ASSETS.md`](ASSETS.md)
(the photographs file by file in [`PHOTOS.md`](PHOTOS.md)).
