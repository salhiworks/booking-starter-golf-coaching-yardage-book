import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the
 * website's own copy and photos: until the owner publishes, the page shows
 * exactly these. Lessons, fees, lengths, hours, the address, phone and email
 * are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is
 * stored under it. Add a new id instead.
 *
 * This file is also imported by vite.config.ts (Node), so it imports nothing
 * local. Default photo `src` values are keys of src/content/photoVariants.ts.
 *
 * Yardage Book: every section opens with a small label beside a ringed green
 * (`<section>.label`). Headings may wrap words in *asterisks*: on paper those
 * words get a pin-flag-yellow highlighter stroke; on the dark bands they are
 * set in yellow.
 *
 * Copy rules (CLAUDE.md): one golfer, one coach, one lesson per booking, at
 * the teaching tee; no promised handicap, distance or score; no invented coach
 * name, PGA/LPGA membership, certifications, tour players, years, reviews or
 * testimonials; no packages, memberships, group clinics, on-course lessons or
 * club sales.
 */
const SAMPLE_HELP =
  'A “Sample photo” label stays on it until you replace it with your own photo — use only photos you took or have the right to use. Never present a stock photo as you, your range or a golfer you teach.';

type Img = { src: string; alt: string; width: number; height: number };
const P = (name: string, alt: string): Img => ({ src: `/photos/${name}-800.webp`, alt, width: 800, height: 1000 });
const L = (name: string, alt: string): Img => ({ src: `/photos/${name}-960.webp`, alt, width: 960, height: 640 });
const EMPHASIS = 'Wrap a word or two in *asterisks* to mark them with your accent colour.';
const LINES = 'One per line.';
const LABEL = 'The small label above the heading, beside the drawn green. Two to four words.';

/** One section's small label. */
const label = <S extends string>(section: S, text: string) =>
  ({ type: 'text', id: `${section}.label` as `${S}.label`, label: 'Section label', help: LABEL, default: text, maxLength: 36 }) as const;

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and the accent colour.',
      fields: [
        {
          type: 'text',
          id: 'brand.wordmark',
          label: 'Name',
          help: 'Shown beside the mark in the header and very large in the footer. Up to 40 characters, so your full name fits.',
          default: 'Lowpoint',
          maxLength: 40,
          required: true,
        },
        { type: 'text', id: 'brand.descriptor', label: 'Line beside the name', help: 'Two or three words.', default: 'golf coaching', maxLength: 28 },
        {
          type: 'image',
          id: 'brand.logo',
          label: 'Logo',
          help: 'Optional. A wide logo on a transparent background, drawn for a light background. It replaces the mark and name in the header.',
          default: null,
          aspectRatio: 4,
        },
        {
          type: 'color',
          id: 'brand.accent',
          label: 'Accent colour',
          help: 'The pin flag’s colour: the main buttons, the flag in the drawings, the highlighted words, the chosen answer, day and time. It carries dark text, so pick a BRIGHT colour — pin-flag yellow (the original), a lime, a coral, a sky blue. Deep colours are refused.',
          default: '#f5c518',
          contrastWith: '#1a2422',
          minContrast: 4.5,
        },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'The headline, your photo taped in as a narrow print, and the drawn hole with three live notes beside it. The notes come from your Services and hours.',
      fields: [
        { type: 'text', id: 'hero.kicker', label: 'What you do', default: 'Private golf coaching', maxLength: 40 },
        { type: 'text', id: 'hero.place', label: 'Where you are', default: 'East Dallas', maxLength: 32 },
        { type: 'text', id: 'hero.title', label: 'Headline', help: EMPHASIS, default: 'One golfer. One coach. *One bay.*', maxLength: 60, required: true },
        {
          type: 'longText',
          id: 'hero.lede',
          label: 'One sentence',
          default: 'Private golf lessons for adults and juniors on the teaching tee of a public range — your swing, your clubs, one thing at a time.',
          maxLength: 160,
          rows: 2,
        },
        { type: 'text', id: 'hero.cta', label: 'Main button', default: 'Book a lesson', maxLength: 28, required: true },
        { type: 'text', id: 'hero.secondary', label: 'Second link', help: 'Leads to “Where are your shots going?”.', default: 'Where are your shots going?', maxLength: 36 },
        { type: 'text', id: 'hero.card', label: 'Drawing heading', help: 'The small heading over the drawn hole on the first screen.', default: 'Hole 1 · Your first lesson', maxLength: 32 },
        {
          type: 'image',
          id: 'hero.photo',
          label: 'Main photo (portrait 4:5)',
          help: `Portrait (4:5), taped onto the first page as a narrow print beside the headline. A swing at your range reads best. ${SAMPLE_HELP}`,
          default: {
            src: '/photos/hero-swing-1200.webp',
            alt: 'Seen from behind, a golfer in a navy polo and light trousers holds a high follow-through on a green practice mat, the driving range and a blue sky beyond.',
            width: 1200,
            height: 1500,
          },
          aspectRatio: 4 / 5,
        },
      ],
    },
    {
      id: 'shots',
      label: 'Where are your shots going?',
      description:
        'Visitors pick where their game needs help and see the part of the hole lit up, what usually helps, and the lesson that fits with its live length and fee. Each answer names one of your lessons (or a word from its name).',
      fields: [
        label('shots', 'Your shots'),
        { type: 'text', id: 'shots.title', label: 'Heading', help: EMPHASIS, default: 'Where are your shots *going?*', maxLength: 48, required: true },
        { type: 'text', id: 'shots.intro', label: 'Line under the heading', default: 'Pick the part of your game that costs you most. A guess is fine.', maxLength: 90 },
        {
          type: 'list',
          id: 'shots.items',
          label: 'Answers',
          help: 'Up to six, in the visitor’s words. The drawing lights the part of the hole the answer names — words such as “tee”, “into”, “around”, “on the green”, “distances”; anything else lights the whole hole.',
          itemLabel: 'Answer',
          maxItems: 6,
          fields: [
            { type: 'text', id: 'answer', label: 'Answer', default: '', maxLength: 24, required: true },
            { type: 'text', id: 'problem', label: 'What it looks like', default: '', maxLength: 80 },
            { type: 'text', id: 'helps', label: 'What usually helps', default: '', maxLength: 110 },
            { type: 'text', id: 'lesson', label: 'Lesson', help: 'The name of one of your lessons, or a word from it.', default: '', maxLength: 60, required: true },
          ],
          default: [
            { answer: 'Off the tee', problem: 'Tee shots that slice, hook or start offline.', helps: 'Start line first — where the ball starts tells most of the story.', lesson: 'Long Game Lesson' },
            { answer: 'Into the green', problem: 'Iron shots that come up short, thin or heavy.', helps: 'Contact first: ball, then turf, the same way each time.', lesson: 'Private Lesson' },
            { answer: 'Around the green', problem: 'Chips that run past, bunker shots that stay in.', helps: 'One chip and one bunker shot you trust, before anything fancy.', lesson: 'Short Game Session' },
            { answer: 'On the green', problem: 'Three-putts, and short ones that slide by.', helps: 'Pace first, then start line — and a routine you repeat.', lesson: 'Putting Session' },
            { answer: 'My distances', problem: 'Never sure which club to hit.', helps: 'Measure what each of your clubs really carries, and write it down.', lesson: 'Club Gapping Session' },
            { answer: 'Just starting', problem: 'New to golf, or back after years away.', helps: 'Grip, set-up and a swing you can repeat, at your pace.', lesson: 'First Swing Assessment' },
          ],
        },
        {
          type: 'text',
          id: 'shots.note',
          label: 'Line under the answers',
          help: 'Shown under the answer card. Booking from an answer writes it into the booking note.',
          default: 'Booking from here adds your answer to the note, so the lesson starts where you need it.',
          maxLength: 120,
        },
      ],
    },
    {
      id: 'lessons',
      label: 'Lessons & fees',
      description: 'The words around your lessons. Names, descriptions, lengths and fees are edited in Services — keep descriptions to a sentence or two.',
      fields: [
        label('lessons', 'The scorecard'),
        { type: 'text', id: 'lessons.title', label: 'Heading', help: EMPHASIS, default: 'Lessons *& fees.*', maxLength: 44, required: true },
        { type: 'text', id: 'lessons.intro', label: 'Line under the heading', default: 'One golfer, one coach, one lesson at a time.', maxLength: 90 },
        {
          type: 'text',
          id: 'lessons.weekly',
          label: 'Coming regularly',
          default: 'Coming regularly? Book each lesson here — most golfers book a few weeks ahead.',
          maxLength: 120,
        },
        {
          type: 'text',
          id: 'lessons.footnote',
          label: 'Small print',
          default: 'Paid at the tee by card or cash. Range balls during a lesson are included. Nothing is paid online — no deposits, packages or memberships.',
          maxLength: 160,
        },
      ],
    },
    {
      id: 'method',
      label: 'How a lesson goes',
      description: 'The lesson in a few steps, each with a marker, beside a photograph.',
      fields: [
        label('method', 'The routine'),
        { type: 'text', id: 'method.title', label: 'Heading', help: EMPHASIS, default: 'Work on *one thing* at a time.', maxLength: 48, required: true },
        {
          type: 'list',
          id: 'method.items',
          label: 'Steps',
          help: 'Up to four. Keep each to a sentence.',
          itemLabel: 'Step',
          maxItems: 4,
          fields: [
            { type: 'text', id: 'marker', label: 'Marker', help: 'A short marker in figures — “0′”, “10′”, “End”.', default: '', maxLength: 8 },
            { type: 'text', id: 'title', label: 'Title', default: '', maxLength: 32, required: true },
            { type: 'text', id: 'text', label: 'Sentence', default: '', maxLength: 120 },
          ],
          default: [
            { marker: '0′', title: 'Warm up and talk', text: 'A few easy swings while you say how your game has been, on the course and on the range.' },
            { marker: '10′', title: 'Watch the ball', text: 'You hit balls as you normally would. We look at where they go first, then at why.' },
            { marker: '25′', title: 'One change', text: 'One thing to work on — never five — practised until it feels a little less strange.' },
            { marker: 'End', title: 'Take it home', text: 'A short practice plan, written down, for the range between lessons.' },
          ],
        },
        {
          type: 'image',
          id: 'method.photo',
          label: 'Photo (wide)',
          help: `Wide (3:2). A lesson moment reads best. Remove it for text only. ${SAMPLE_HELP}`,
          default: L('method-putt', 'From the knees down, a golfer in light trousers and navy trainers sets a putter behind a white ball on a practice green.'),
          aspectRatio: 3 / 2,
        },
      ],
    },
    {
      id: 'tee',
      label: 'The teaching tee',
      description: 'Where you teach and who lessons are for, beside a drawn plan of the range with your photo taped onto it.',
      fields: [
        label('tee', 'The teaching tee'),
        { type: 'text', id: 'tee.title', label: 'Heading', help: EMPHASIS, default: 'The far-left mat, *by the green.*', maxLength: 56, required: true },
        {
          type: 'longText',
          id: 'tee.text',
          label: 'A few sentences',
          help: 'In your own words. Add qualifications only if you hold them — the sample says none.',
          default:
            'Lowpoint is one coach teaching from Bay 1, the end mat of a public driving range in East Dallas, with the practice green and bunker a short walk away. A basket of balls, your own clubs and no hurry.',
          maxLength: 280,
          rows: 3,
        },
        { type: 'longText', id: 'tee.for', label: 'Who lessons are for', help: LINES, default: 'Complete beginners\nComing back to golf\nWeekend golfers\nLeft- and right-handed\nJuniors, 8 to 17', maxLength: 180, rows: 5 },
        {
          type: 'text',
          id: 'tee.minors',
          label: 'Golfers under 18',
          default: 'Under 18? A parent or guardian books with their own details and stays at the range during the lesson.',
          maxLength: 130,
        },
        {
          type: 'text',
          id: 'tee.weather',
          label: 'Weather',
          default: 'Lessons are outdoors. If lightning or heavy rain stops one, we move it to another day at no charge.',
          maxLength: 130,
        },
        {
          type: 'longText',
          id: 'tee.plan',
          label: 'Getting to the bay',
          help: 'Up to four lines, in this order: where to park, where to check in, your bay, the practice area. The plan numbers them 1 to 4.',
          default: 'Free parking by the clubhouse\nCheck in at the range shop\nBay 1, the far-left mat\nPractice green and bunker',
          maxLength: 200,
          rows: 4,
        },
        {
          type: 'image',
          id: 'tee.photo',
          label: 'Photo (wide 2:1)',
          help: `Wide (2:1), shown as a small print taped onto the plan. Your bay reads best. ${SAMPLE_HELP}`,
          default: {
            src: '/photos/tee-bay-1440.webp',
            alt: 'A driver rests behind a yellow range ball on a green practice mat, beside a tray of yellow balls and a green basket on the concrete.',
            width: 1440,
            height: 720,
          },
          aspectRatio: 2,
        },
      ],
    },
    {
      id: 'faq',
      label: 'Questions',
      description: 'Short answers and policies. Until you edit them they are labelled “Sample policies”.',
      fields: [
        label('faq', 'Before you book'),
        { type: 'text', id: 'faq.title', label: 'Heading', help: EMPHASIS, default: 'Asked at *the range.*', maxLength: 44, required: true },
        {
          type: 'list',
          id: 'faq.items',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 10,
          fields: [
            { type: 'text', id: 'question', label: 'Question', default: '', maxLength: 90, required: true },
            { type: 'longText', id: 'answer', label: 'Answer', default: '', maxLength: 400, rows: 3 },
          ],
          default: [
            { question: 'How many lessons until I break 90?', answer: 'No one can honestly promise a score or a handicap. It depends on where you start, how often you practise and how often you play.' },
            { question: 'Do you teach on the course, or in groups?', answer: 'No — every lesson is one golfer and one coach, at the teaching tee and the practice green beside it.' },
            { question: 'Can I buy a package or a membership?', answer: 'Each booking is one lesson, paid at the tee. Coming regularly? Book a few weeks ahead; you pay lesson by lesson.' },
            { question: 'What should I bring?', answer: 'Your own clubs if you have them, flat or soft-spiked shoes, water, and a glove if you use one. Range balls for the lesson are included.' },
            { question: 'Do you sell or fit clubs?', answer: 'Not through this website. If a different club would help, we talk about it in person — there is never any pressure to buy.' },
            { question: 'Cancelling or paying?', answer: 'Please give 24 hours’ notice. Lessons are paid at the tee by card or cash, never online.' },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The closing booking band and the top of the booking sheet.',
      fields: [
        label('book', 'Book a lesson'),
        { type: 'text', id: 'book.title', label: 'Heading', help: EMPHASIS, default: 'See you *on the tee.*', maxLength: 56, required: true },
        { type: 'text', id: 'book.intro', label: 'Line under the heading', default: 'A 6-digit code from your email confirms it. No account, nothing to pay online.', maxLength: 120 },
      ],
    },
    {
      id: 'visit',
      label: 'Finding the tee',
      description: 'Hours, address, phone and email come from your Business settings. Add how to find the teaching tee.',
      fields: [
        label('visit', 'Visit'),
        { type: 'text', id: 'visit.title', label: 'Heading', help: EMPHASIS, default: 'When we’re *on the tee.*', maxLength: 44, required: true },
        {
          type: 'longText',
          id: 'visit.note',
          label: 'Finding the tee',
          default: 'Arrive ten minutes early to loosen up and pick up your basket at the range shop. The plan of the teaching tee shows the way from the car park to Bay 1.',
          maxLength: 240,
          rows: 3,
        },
        {
          type: 'image',
          id: 'visit.photo',
          label: 'Photo (portrait 4:5)',
          help: `Portrait (4:5), a small print beside the address. Your range reads best. ${SAMPLE_HELP}`,
          default: P('visit-green', 'A yellow flagstick with a green-and-white flag stands in the hole on a practice green, a sand bunker and trees behind it.'),
          aspectRatio: 4 / 5,
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line under the name', default: 'Private golf lessons, one golfer at a time.', maxLength: 90 }],
    },
    {
      id: 'seo',
      label: 'Search & sharing',
      description: 'Search engines and link previews show new text after the website is next deployed.',
      fields: [
        {
          type: 'text',
          id: 'seo.title',
          label: 'Page title',
          help: 'Search engines and link previews show new text after the website is next deployed.',
          default: 'Lowpoint — private golf lessons in Dallas',
          maxLength: 80,
          required: true,
        },
        {
          type: 'longText',
          id: 'seo.description',
          label: 'Page description',
          help: 'One or two sentences for search results. Updated after the next deploy.',
          default: 'One-to-one golf lessons for adults and juniors at a driving range in East Dallas — long game, short game, putting and club distances. Book online, pay at the tee.',
          maxLength: 180,
          rows: 3,
          required: true,
        },
      ],
    },
  ],
});
