# Make this starter yours — the Claude Code prompt

Fill in the four lines at the top, then paste the whole prompt into a Claude Code session opened in
this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this private golf coaching starter for my coaching.

Business name: <YOUR NAME OR COACHING BUSINESS>
City and area, and where I teach: <e.g. Phoenix, Arcadia — the end bay of a public range>
Time zone (IANA): <e.g. America/Phoenix>
How I coach, in a few words: <e.g. adults and juniors, short game first, lots of simple drills>

Follow CLAUDE.md (already loaded in this session — no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts — name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html — the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts — rewrite every DEFAULT text for my coaching, in English: the name and the
   line beside it, what I do and where, the headline, the sentence, main button, second link and the
   yardage-card heading; each section's label; "Where are your shots going?" (heading, line, the six
   answers — the answer, what it looks like, what usually helps, and the lesson it points to by name
   or a word from it — and the line under them); the lessons heading, line, the regular-golfer line
   and small print; how a lesson goes (four steps with short markers); the teaching tee (my own
   words; who lessons are for; how golfers under 18 book; the weather); the questions & policies (my
   real policies — cancellations, payment, weather, equipment); the booking heading and introduction;
   the visit note; the footer line and the search title and description.
   Keep field ids, types, limits and photos. Keep the sample photos (they stay labelled "Sample
   photo" until I upload my own).
   Keep the honesty rules: one booking is one lesson for one golfer, in person at my one teaching
   tee; no group clinics, on-course lessons, packages or memberships; never promise a score, a
   handicap, a distance or a pace; no club sales online — equipment is talked about in person; no
   qualifications, memberships (PGA, LPGA or other), playing record, famous students, years of
   coaching, reviews or testimonials unless I tell you they are true; nothing is paid online and
   there are no deposits; no lesson lengths or fees written into the copy.
   Keep the copy SHORT — a sentence where the sample has one.
4. Only if pin-flag yellow clearly doesn't fit my brand (otherwise skip this step): change the
   default of brand.accent in src/content/site.ts (a BRIGHT colour that keeps dark ink #1a2422 at
   4.5:1 — a lime, a sky blue, a coral) and both colours in src/admin-theme.css. The paper pages and
   petrol bands are part of the design and stay.

Do not change the layout, the booking flow, src/lib/engine.ts, src/lib/preset.ts,
src/lib/services.ts, src/lib/zone.ts, src/demo/, supabase/, booking-engine.lock.json or
package.json. Do not invent lessons, fees, opening hours or qualifications I haven't told you about —
lessons, fees and hours are set in the dashboard. When done, run npm run build and fix any error,
then show me the result with npm run dev.
```

## After the prompt

- **Your lessons:** dashboard → Services. One booking is one lesson with you, for one golfer and one
  kind of lesson. The time shown is the time on the tee.
  - **Kinds.** The page reads each lesson's kind from the words in its name (then its description):
    *assessment, evaluation, first lesson, intro, trial, swing check* → **Start here** (its own group
    in the booking sheet, listed first); *junior, kids, youth, teens, ages 8…* → **Juniors**;
    *gapping, distances, yardages, carry, club check* → **Distances**; *putting, putter, green
    reading* → **Putting**; *short game, chipping, pitching, bunker, wedges* → **Short game**; *long
    game, driver, woods, long irons, tee shots* → **Long game**; *lesson, session, coaching, swing* →
    **Lesson**. Anything else is a plain lesson.
  - **Descriptions.** Keep them to one or two short sentences: the scorecard shows the part before
    "Good for:" and the "Good for" line under it.
  - **Fees.** A fixed fee is the lesson; tick "from" if the fee is agreed before you start; 0 is shown
    as *Free*. Nothing is paid online. Packages and memberships are not supported — a regular golfer
    books each lesson.
  - **Who it's for.** End a description with `Good for:` — `Good for: three-putts`. Describe a
    situation, never a promised result.
- **Where are your shots going?:** Website → that section. Each answer names a lesson by its exact
  name or a word from it ("Putting"); the card shows that lesson's live length and fee and a Book
  button that writes the answer into the booking note. The hole drawing lights the part of the hole
  the answer's words point to — *tee, driver, woods* → the tee shot · *into, approach, irons* → the
  approach · *around, chip, bunker* → around the green · *on the green, putt* → the green ·
  *distances, clubs, carry* → every yardage marker · anything else → the whole hole. An answer whose lesson you no
  longer offer keeps its words and shows no Book button.
- **Headings:** wrap a word or two in *asterisks* to set them in italic, with your accent colour.
- **Photos:** Website → each section. Use only your own photos. The "Sample photo" label disappears
  from each one you replace.
- **Golfers under 18:** a parent or guardian books with their own details; the booking note asks only
  for where shots go, experience, left-handedness and a junior's first name and age — never health or
  other sensitive details.
- **Online booking:** dashboard → Settings, once email sending works (see BOOKING_ENGINE.md).
