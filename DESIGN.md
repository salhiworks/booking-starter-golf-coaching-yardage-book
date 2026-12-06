# Yardage Book — the design system

**The idea.** A caddie's yardage book: the pocket notebook a good player carries round, one page
per hole — the hole drawn from above in pencil, the green's slopes as contour rings, carry
distances written beside the bunkers. Golf is learnt one shot at a time, and a lesson is about
knowing *where your shots go*, so the site reads like that book: plain paper, pencil-graphite ink,
measured figures in a mono face, hand-drawn holes, and one colour borrowed from the flagstick —
pin-flag yellow. Calm, exact, a little sporting; never a country-club brochure, never a
"crush your handicap" landing page.

Written before the build as its specification (booking-add-niche step 2); kept up to date with it.

## Colour (`src/styles/tokens.css`)

| Token | Value | Role |
|---|---|---|
| `--paper` (yardage paper) | `#f2f0e7` | The reading pages — first screen, lessons & fees, the teaching tee, visit |
| `--paper-2` (page shade) | `#e8e4d6` | How a lesson goes, questions |
| `--raised` (card stock) | `#fcfbf6` | The yardage-book spread, the plan of the range, the scorecard, the hours card and the sheet |
| `--spruce` (range at dusk — petrol) | `#11262b` | Where are your shots going?, the scorecard's and the hours card's header rows, the booking band, the footer |
| `--ink` / `--ink-soft` / `--muted` | `#1a2422` / `#34403d` / `#5b6662` | Pencil-graphite text (≈ 15 · 10 · 5.6 : 1 on paper) |
| `--contour` / `--fairway` / `--sand` | `#6f8c63` / `#cfdbbf` / `#e6d8b4` | **Drawing only** — contour rings, fairway and bunker fills in the hole drawings; never text |
| `--accent` (pin-flag yellow) | `#f5c518` | **Owner-editable.** A BRIGHT colour that carries ink text (checked at 4.5:1 against ink): every main button, the pin flag, the lit zone of the hole, the chosen answer, the highlighter stroke under emphasised words, selected days and times. Never small text on paper; on petrol it may colour display words. |

The emphasis (`*asterisks*` in headings) is ink on paper with a yellow highlighter stroke laid
under the words — the way a player marks a yardage — and yellow type on petrol.

## Type

- **Zilla Slab** (600 headings, 700 the wordmark and big figures, 500 italic for emphasis) — a
  sturdy, slightly sporting slab, like the lettering on a scorecard or a yardage marker.
- **Public Sans** (variable) — reading text, buttons, labels.
- **Azeret Mono** (variable) — every measured figure: lengths, fees, yardages in the drawings,
  times, section numbers. Figures are the voice of a yardage book.

None of the three is used elsewhere in the collection.

## The one ornament: the contour

A green as a yardage book draws it: two to four hand-drawn contour rings around a pin dot, a small
yellow flag on the pin. It appears as:

- the **mark** (a flag on a ringed green) beside the name;
- every **section label** (a small ringed green, the section number in mono, the label);
- the **drawn hole** on the first screen's left page (tee, fairway, bunkers, the green in rings, the pin) keyed to the live notes;
- the **hole drawing** in "Where are your shots going?" (tee, fairway, bunkers, the green with its
  rings) — the zone each answer is about lit in pin-flag yellow, a dashed shot line to it;
- the **plan of the range** in the teaching tee (the practice green in rings beside the lit bay), and the
  **pin flag** that marks the booking row's last cell and the footer's first.

Decorative everywhere (`aria-hidden`); the words beside it are the text.

## Sections

1. **First screen (a yardage-book spread, height-aware)** — the book lies open on the desk: two facing
   pages of card stock with a fold down the spine and page numbers in the outer corners. The left page
   is the **drawn hole** (tee box, a fairway bending to the green, two bunkers, the green in contour
   rings round the pin, carry marks 150 · 100 · 50) with three keys, and beside it the live facts set
   as the book's notes, each level with its key: ① Tee — the first lesson's name, length and fee (the
   "start here" service); ② Fairway — lessons from (the lowest adult fee); ③ Green — the open status.
   The right page carries the label, the h1 "One golfer. One coach. *One bay.*", one sentence, Book a
   lesson + "Where are your shots going?", and the swing photograph taped in at the top corner as a
   narrow print. Phones: the words page first (the print beside the label; after the actions on
   short phones), the fold across, then the hole page.
2. **Where are your shots going? (petrol)** — six answers in the visitor's words (a tab list: Off
   the tee · Into the green · Around the green · On the green · My distances · Just starting); one
   hole drawn from above with the matching zone lit and a dashed shot line; a card: what usually
   helps (one line), the lesson that fits with its live length and fee, Book — which writes
   "Shots going: Around the green" into the booking note. An illustration, never a diagnosis.
3. **Lessons & fees (paper)** — the **scorecard**: a white card ruled like a golf scorecard, a
   petrol header row (Lesson · Length · Fee), one row per engine service in page order, the
   start-here lesson first with a yellow "Start here" tag; each row: name, one line, *Good for*,
   the length and fee in mono, Book (the whole row is the link). Under it: "each lesson is booked on
   its own" and how lessons are paid. Phones: rows stack.
4. **How a lesson goes (page shade)** — the routine in four steps along a dashed shot line, each
   with its minute marker in mono, beside a photograph of irons on the grass.
5. **The teaching tee (paper)** — "The far-left mat, *by the green.*": a **plan of the range** drawn
   from above on squared paper — the field with its distance arcs and targets, the row of mats with
   the teaching bay lit in yellow, the practice green and bunker, the range shop, the car park and the
   walk between them as a dashed line — keyed 1–4 to the owner's own "Getting to the bay" lines, with
   the photograph of the bay taped onto the plan's corner as a small print; beside it a few sentences,
   who lessons are for as pills, juniors (a parent books) and weather.
6. **Questions (page shade)** — "Asked at *the range.*": six short answers in disclosure rows, labelled "Sample policies".
7. **Booking (petrol)** — no photograph: booking laid out as **one row of the scorecard**, ruled in
   chalk — a "Hole" row head, holes 1–3 (Choose a lesson · Pick a time · Confirm it's you / Send your
   request) and, in the last cell, the pin and its yellow pennant with the button at its foot. Phones:
   the holes stack, the flag cell last.
8. **Visit (paper)** — "When we're *on the tee.*": the lesson hours as a **scorecard** (a real table:
   the seven days as its holes, numbered 1–7 in the petrol head row, an Opens and a Closes row, closed
   days hatched, today's column in yellow) beside the address; the way in under the card, with the
   practice-green photograph taped in as a small print.
9. **Footer (petrol)** — the last row of the card: one chalk-ruled strip — the pin flag with the name at
   its ordinary size and the line under it, the sections, the contact details, Book — then © and owner login.

## Motion

Section labels, headings and photographs rise into place as they arrive; on the hole drawing the
lit zone fades and the shot line draws itself to it when the answer changes. All off under
`prefers-reduced-motion` (and nothing is hidden without `html.js-reveal`).

## Layout

One centred shell (`--page-max: 100rem`). Breakpoints: 640, 960 (the spread opens across the
desk, the shots board in columns, the scorecard as a table, the plan beside the tee's words, the
booking row in one line, the hours card beside the address), 1120 (the section links in the header;
the line beside the name returns at 1280), 1200 (a larger print). Short laptops (≤ 860 px tall) tighten the first screen
so the action always shows. Photographs have a 2 px radius, like a print tucked into the book;
buttons are squared (4 px), like a scorecard's cells; the spread, the plan, the scorecard and the hours card use
1 px ink rules; prints carry a paper border, a strip of tape and a slight tilt. 44 px targets everywhere; no horizontal overflow from 320 px.
