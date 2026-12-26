# Private Golf Coaching "Yardage Book" Starter — project rules

A one-page booking website for a private golf coach who teaches one golfer at a time at one teaching
tee, shipped as **Lowpoint Golf Coaching** (a fictional coach on Bay 1 of a public range in East
Dallas: a first swing assessment, a private lesson, a long game lesson, a short game session, a
putting session, a club gapping session and a junior lesson — one golfer and one lesson per booking,
in person at one fixed address) for the owner to make their own. Its identity lives in
`src/site.config.ts`; `CUSTOMIZE.md` is the prompt that personalizes it. Built around
**@profitstudio/booking-engine** **2.0.1** (pinned; lock in `booking-engine.lock.json`). The
engine owns booking; this project owns the public design.

Read before changing anything:
- `BOOKING_ENGINE.md` — the engine's rules (engine-owned; `npx booking-engine sync` replaces it).
- `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` — the full contract. It wins on technical points.
- `DESIGN.md` — the visual system. `PHOTOS.md` — photo sources and licences.

## The Live Demo layer — leave it alone

- `src/demo/` is the public Live Demo's in-browser engine and sample data. Only
  `npm run dev:demo` / `npm run build:demo` use it (`vite --mode demo` defines
  `__BOOKING_DEMO__`); in every other build it is compiled out. Never read, edit
  or "fix" it while customizing the website.
- Keep the `__BOOKING_DEMO__ ? … : …` branches as they are: the demo wording
  (no email is sent) must stay true in the demo, and the real wording in production.
- `src/demo/engine/` is vendored from the Niche Pack workspace — edit it there.
- `src/admin-main.tsx` passes `emailDelivery={__BOOKING_DEMO__ ? 'none' : undefined}`:
  only the demo's dashboard says no email is sent. Never set it on a real site.

## Engine boundaries (from BOOKING_ENGINE.md)

- All booking data goes through the ONE instance in `src/lib/engine.ts`. Never import
  `@supabase/supabase-js` for booking data, call `booking_*` RPCs or write SQL for booking tables.
- Never edit `supabase/migrations/*_booking_engine_*.sql`, `supabase/functions/booking-mailer/`,
  `booking-engine.lock.json` or `node_modules`.
- Only the publishable key may reach the website (`VITE_SUPABASE_URL` + `VITE_SUPABASE_PUBLISHABLE_KEY`,
  both or neither). Never a secret/`service_role` key, never an email provider key, in any file or `VITE_` variable.
- Show only the slots `getAvailability()` returns; send `slot.startsAt` back unchanged; show dates and
  times in `business.timezone`. Never compute availability in the browser — the calendar only reshapes
  engine data with the engine's helpers (`monthGrid`, `groupSlotsByPartOfDay`, `isFewLeft`, `nextAvailableDay`…).
- Label slot times with the server's business-local `slot.time` / `confirmation.time` via `formatClockTime`.
- Book in two steps: `requestBooking()` → code step → `verifyBooking()`. "Send a new code" =
  `resendVerificationCode()`; "Choose another time" = await `cancelBookingRequest()`, then reload availability.
- Handle `ok: false` on every call. Show success only after `verifyBooking()` returned `ok: true`
  (pending → "Request received — we'll check the calendar and confirm the time shortly.",
  confirmed → "Your lesson is booked."). Preview answers `PREVIEW_MODE`: say so honestly, never a success screen.
- Read the engine's answer strictly (`src/lib/bookingStatus.ts`): say "booked" only when `status === 'confirmed'`
  and "request received" only when it is `'pending'` — never treat "not pending" as booked. `BOOKING_INACTIVE`
  (the code was accepted earlier, but the request was declined, cancelled or not confirmed in time) is never a
  success: show "This request is no longer active. Please choose a new time or contact the business." with the
  reference, go back to the times, and forget the remembered code so no recovery path verifies it again.
- `business.policies.onlineBookingEnabled === false` (or `BOOKING_DISABLED`) → contact details instead of the flow.
- The engine sends every booking email. Never add an email service to the website.
- Keep the packaged dashboard on `/admin/` (`admin/index.html` → `src/admin-main.tsx`). Never fork or restyle it:
  `src/admin-theme.css` sets only `--pbe-accent` / `--pbe-accent-text` per mode.

## What the engine does not do — never fake it

**One booking = one lesson: a reserved block of the one coach's time, for ONE golfer, for one kind of
lesson, on one calendar, in person at the teaching tee's fixed address.** Its length is the time on
the tee (or the practice green beside it); the buffer after it is the coach's notes and the next
basket of balls. Fees are paid at the tee — never online, no deposits. Bookings confirm on the code
(`autoConfirm: true` in the preset); the owner may switch to reviewing requests in the dashboard, and
the flow then says "request".

**One golfer, one place.** There are no group clinics, camps, capacities, "spots left", waitlists,
second coaches, playing lessons on the course or lessons at another club. The engine's booking emails
print the teaching tee's address as the place of every lesson, so never offer a lesson on a course,
at the golfer's home club or online, and never imply two golfers can share one booking.

**One lesson, not a programme.** Two lessons are two bookings — never present them as a package, a
series, a membership, a block of five or a combined fee. A regular golfer books each lesson ("book a
few weeks ahead"); nothing recurring is created.

**Kinds are read from names.** "First Swing Assessment", "Private Lesson", "Long Game Lesson", "Short
Game Session", "Putting Session", "Club Gapping Session" and "Junior Lesson (ages 8–17)" are ordinary
engine services; the website only reads their KIND (start · junior · gapping · putting · short · long
· lesson, in that test order) from the words in the name (`src/lib/services.ts`) — to group the
booking sheet (first lesson here? · lessons), to list the assessment first, to label each row of the
scorecard and to say "Mostly on the practice green" for putting and short game. "Where are your shots
going?" links each answer to a lesson with `serviceFor` (the exact name, else a name containing the
owner's words from the start of a word, else the first lesson of the kind the words name; with none,
no Book button) and to a part of the hole drawing with `zoneOf` (`src/lib/zone.ts`, from the answer's
words). Its Book writes `Shots going: Off the tee` into the booking note.

**Honest coaching.** Never promise or imply a score, a handicap, a distance, a pace ("break 90 in six
weeks") or a "fixed" slice. The answers describe what a problem looks like and what usually helps —
never an outcome. Never invent the coach's name, teaching qualifications or memberships (PGA, LPGA or
any other), a playing record, tour players or famous students, years of coaching, clubs, reviews or
testimonials. Equipment: the site sells and fits no clubs; the Club Gapping Session measures the
golfer's OWN clubs; a different club is talked about in person, with no pressure. Every stock photo is
labelled and never presented as the coach, the range or a student.

**Golfers under 18.** A parent or guardian books with their own name, email and phone, receives every
email and stays at the range during the lesson. The booking form asks for a name, an email and a
phone number — nothing else. The notes field is **Anything we should know (optional)** with the
helper "For example where your shots go, how long you've played, or whether you're left-handed.
Booking for a golfer under 18? Add their first name and age. Please don't include health or other
sensitive details." Never add a field for a date of birth, a handicap certificate, medical details,
documents or uploads.

A new booking feature needs a new engine version — never custom database code or browser-side logic:

- group clinics, camps, capacities, waitlists, several coaches or bays;
- lessons at another location (on the course, at a club, at home) or online;
- linked or recurring bookings, series, packages, memberships or gift cards;
- deposits, cancellation fees or any online payment;
- golfer accounts, swing videos, launch-monitor data, progress records or file uploads.

## Where things live

| What | Where |
|---|---|
| Engine instance (preview: name, `America/Chicago`, placeholder contact) | `src/lib/engine.ts` |
| This site's preset (sample lessons, hours, policies; "golfers"/"lessons") — also the dashboard's starter set | `src/lib/preset.ts` (`sitePreset`) |
| Kind from the name, its label (`KIND_LABEL`), page order (`indexOrder`), booking-sheet groups (`kinds`), `serviceFor` (words → lesson), "Good for:" parsing, length and fee terms | `src/lib/services.ts` |
| Which part of the hole an answer points to (`zoneOf`) | `src/lib/zone.ts` |
| What the owner can edit (every text and photo — name, descriptor, hero (what you do, where, headline, sentence, buttons, yardage-card heading, photo), each section's label, "Where are your shots going?" (heading, line, the answers — answer, what it looks like, what usually helps, lesson — and the line under them), the scorecard's words, how a lesson goes (steps with markers, photo), the teaching tee (text, who for, under 18, weather, photo), questions & policies, booking words and photo, visit note and photo, footer line, search title and description, logo, accent colour) | `src/content/site.ts` (`defineSiteContent`) |
| Content store + brand → CSS variable (`--accent`) | `src/lib/content.ts` |
| Design tokens — the ONLY file with raw colours, fonts, sizes, spacing | `src/styles/tokens.css` |
| Base / page / booking styles (tokens only) | `src/styles/base.css`, `site.css`, `booking.css` (note: booking.css owns `.sheet` (the booking dialog), `.rail`, `.parts`, `.part`, `.pick`, `.time`, `.summary`, `.step-title` — the page uses its own names: `.label`, `.green`, `.yardage`, `.yard`, `.answers`, `.answer`, `.hole`, `.shot-card`, `.card-sheet`, `.row`, `.routine`, `.tee`, `.pills`, `.contours`) |
| Sections | `src/components/*.tsx` (Header, Hero `#top` (the yardage-book spread: the drawn hole with its live notes, the headline, the taped print `Print.tsx`), Shots `#shots` (the answers as a tab list, the hole drawing `Hole.tsx`, the lesson card), Services `#lessons` (the scorecard), Method `#method` (the routine), Tee `#tee` (the plan of the range), GoodToKnow `#questions`, BookingSection `#book` (the scorecard row), Visit `#visit` (the hours card — `dayColumns` in `src/lib/hours.ts`), Footer (the scorecard strip)); the green and section labels `Green.tsx`, the mark `Mark.tsx` (a pin flag on its green), emphasis `Emphasis.tsx`; scroll reveals `src/lib/reveal.ts` (`data-reveal`); the section list for header, phone menu and footer is `src/lib/nav.ts` |
| Booking sheet (a modal `<dialog>` at `#book`; Back/Esc/✕ close it) + the `#book` band | `src/App.tsx` (open/close + history, `startBooking(serviceId, note)`), `src/components/booking/BookingSheet.tsx`, `BookingSection.tsx`, `src/lib/dialog.ts` |
| Booking flow | `src/components/booking/` (BookingFlow = state + engine calls, root `#book-flow`; DayPicker, TimePicker, DetailsForm, CodeStep, Summary, Done) |
| "Open now" + hours changes | `src/lib/useOpening.ts`, `src/lib/hours.ts` |
| Photo variant map | `public/photos/`, `src/content/photoVariants.ts` (generated by `concepts/golf-coaching-yardage-book/photo-pipeline/photos.mjs`) |
| Content baked into `index.html` at build | `vite.config.ts` (`publishedSiteContent`) |

## Rules for future changes

- **The business name goes in whole.** Never shorten it, cut it with an ellipsis or make it tiny to fit: up to 40 characters have their own setting. `src/lib/nameFit.ts` marks a longer name on `<html data-name="medium|long">`, and the end of `src/styles/site.css` sets it, header and footer. If you change the header, look at it with a long name at 320, 390, 768 and 1280 px.
- **Content fields:** render values as text (never `dangerouslySetInnerHTML`), images from the resolved
  `src`/`alt`. Never rename or reuse a field id on a live site — add a new id. Lessons, prices,
  lengths, hours, the address, phone and email are NOT content: they come from the engine.
- `src/content/site.ts` is also imported by `vite.config.ts` (Node): keep it free of local imports.
- **Every Book button** calls `startBooking()` (App): it opens the sheet, or — while online booking is off,
  unconfigured or failing — leads to the `#book` section and its contact details. A row's, the yardage
  card's or an answer's Book passes THAT service's engine id — never a stored price or id.
- **Lengths and prices:** always from the engine (`minutesLabel`, `durationLabel`, `priceLabel`, `priceTerms`).
  Never hard-code a service, length, price or id in copy (questions, answers and steps included).
- **Sample photos:** every photo carries a "Sample photo" label until the owner replaces that field
  (`ownerFields`). Never present a stock photograph as the coach, the range or a student.
- **Default photos:** add variants to `public/photos/` via the photo pipeline, keep the default `src`
  in `site.ts` equal to a key in `photoVariants.ts`, record the source in `PHOTOS.md`. If the
  first-screen default changes, update the `<link rel="preload">` in `index.html` (`imagesizes` must
  match `HERO_SIZES` in `src/components/Hero.tsx`).
- **Policies:** Questions shows a "Sample policies" label until the owner edits `faq.items`.
- **Copy:** short, calm, exact — a sentence where one will do. No "guaranteed", "fix your slice
  for good", "add 30 yards", "PGA-certified", "coach to the pros", no pressure, no promised scores or
  handicaps, no fake urgency, no invented scarcity.
- **Style:** plain CSS with the tokens; no UI kit. 44 px tap targets, visible focus, the
  `prefers-reduced-motion` path, every text/background pair at 4.5:1 (`contrast.mjs` in the concept
  folder). The accent is owner-editable and is a BRIGHT colour that always carries dark ink (the editor
  checks 4.5:1 against ink `#1a2422`): main buttons, the highlighter under italic words on paper, italic
  words on petrol (`--accent-on-ink`), the chosen answer, the flag, the lit zone and shot line on the
  hole, the chosen day and time. As text on paper the accent is never used — links there are ink,
  underlined in the accent (`--accent-text`). The paper pages and petrol bands are fixed.
- **Composition (DESIGN.md):** card-stock paper, petrol green, one accent (pin-flag yellow); Zilla Slab
  for headings (italic for emphasis), Public Sans for reading, Azeret Mono for figures and labels; the
  green (contour rings, a pin and its flag) as the one ornament; every section opens with its numbered
  label; every section inside the one centred shell (`.shell`, `--page-max`). The first screen on wide
  screens fits one screen. Motion — labels, headings and photos rising, the lit zone fading and the
  shot line drawing itself on the hole — is off under `prefers-reduced-motion`; never hide content
  without `html.js-reveal`.
- The public site stays one page (sections + in-page booking flow); no client-side path routes.

## Commands

```bash
npm run dev                              # http://localhost:5404 (preview mode without a backend)
npm run build                            # tsc -b && vite build (multi-page: / and /admin/)
npm run lint                             # oxlint (supabase/functions is ignored)
npm run dev:demo                         # the Live Demo: in-browser engine + dashboard, nothing sent
npm run build:demo                       # the public Live Demo build — never the production site
npx booking-engine doctor                # project check
npx booking-engine doctor --dist dist    # after a build: scans the output for secrets
```

Connecting a backend (Supabase, email) follows INTEGRATION.md §11 — only with the owner's go-ahead.
