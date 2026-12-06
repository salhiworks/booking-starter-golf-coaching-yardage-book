import type { Preset } from '@profitstudio/booking-engine';

/**
 * Lowpoint's own preset (INTEGRATION.md §5): the sample lessons, hours and policies preview mode shows,
 * and the starter set the dashboard offers an owner who has no services yet (<BookingAdmin presets>).
 * Prices are in US dollars, in cents.
 *
 * WHAT A BOOKING IS HERE. One booking = ONE lesson: a reserved block of the one coach's time, for ONE
 * golfer, for one kind of lesson, on the coach's one calendar, in person at the teaching tee (Bay 1 of a
 * public driving range — the business's one fixed address). Its length is the time on the tee; the
 * buffer after it is the coach's notes, a fresh basket of balls and a swept mat for the next golfer.
 *
 * WHAT A PRICE IS HERE. The engine has one price per service: the price of THAT lesson, paid at the tee
 * — never online, no deposits, no packages, no memberships, no lesson cards. Range balls during a lesson
 * are included in its fee (a fact the owner can change in the text, never a hidden charge).
 *
 * At the tee only. The engine's booking emails print the business address as the place of every lesson,
 * so there are no on-course playing lessons, no travel to a golfer's club and no online video reviews.
 * One golfer per booking: no group clinics, no couples' lessons.
 *
 * Honest coaching: a description says what the lesson COVERS, never an outcome — no promised handicap,
 * distance or score. No invented coach name, PGA/LPGA membership, certifications, tour players, years,
 * reviews or testimonials. Clubs are never sold through the site; a fitting conversation is arranged in
 * person. A description may end with "Good for: …" — who it usually suits. The website shows it as its
 * own line.
 *
 * The website reads each lesson's KIND (start · lesson · long · short · putting · gapping · junior) from
 * its name (src/lib/services.ts) — to group the booking sheet, to order the scorecard and to answer
 * "Where are your shots going?".
 */
export const sitePreset = {
  id: 'golf-coaching',
  label: 'Private Golf Coaching',
  terminology: { customer: 'golfer', customers: 'golfers', booking: 'lesson', bookings: 'lessons' },
  previewBusiness: {
    name: 'Sample Golf Coaching',
    currency: 'USD',
    locale: 'en-US',
    contact: {
      email: 'hello@example.com',
      phone: '+1 214-555-0100',
      address: '100 Example Drive, Dallas, TX',
    },
  },
  policies: {
    slotIntervalMinutes: 15,
    minNoticeMinutes: 720,
    maxAdvanceDays: 42,
    autoConfirm: true,
    requirePhone: true,
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  // One coach, one bay: early starts before work from Tuesday to Friday, evenings under the range
  // lights, a long Saturday morning and a short Sunday; closed on Mondays (the range's mowing day).
  workingHours: [
    { weekday: 2, start: '08:00', end: '19:00' },
    { weekday: 3, start: '08:00', end: '19:00' },
    { weekday: 4, start: '08:00', end: '19:00' },
    { weekday: 5, start: '08:00', end: '19:00' },
    { weekday: 6, start: '07:00', end: '15:00' },
    { weekday: 7, start: '09:00', end: '13:00' },
  ],
  services: [
    {
      name: 'First Swing Assessment',
      description:
        'Where your shots go today and why: a few balls with three clubs, a look at grip, set-up and swing, then the one thing to work on first and a short practice plan. Good for: a first lesson, or coming back after a break',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 9500,
      priceFrom: false,
    },
    {
      name: 'Private Lesson',
      description:
        'One lesson on whatever needs it most this week — a club, a shot shape, a habit that crept back. Good for: steady work between rounds',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 8500,
      priceFrom: false,
    },
    {
      name: 'Long Game Lesson',
      description:
        'Driver, woods and long irons: start line, curve and a contact you can repeat. Good for: a slice, a hook, or tee shots that wander',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 11000,
      priceFrom: false,
    },
    {
      name: 'Short Game Session',
      description:
        'Chips, pitches and bunker shots on the practice green: picking the shot, then landing it where you meant to. Good for: shots from 50 yards and in',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 10000,
      priceFrom: false,
    },
    {
      name: 'Putting Session',
      description:
        'Set-up, start line and pace on the practice green, with a few drills to take home. Good for: three-putts and short ones that slide by',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 8000,
      priceFrom: false,
    },
    {
      name: 'Club Gapping Session',
      description:
        'How far each of your own clubs really carries, measured ball by ball on the range, written into a yardage card you keep. No clubs are sold. Good for: knowing which club to hit',
      durationMinutes: 75,
      bufferAfterMinutes: 15,
      priceCents: 12000,
      priceFrom: false,
    },
    {
      name: 'Junior Lesson (ages 8–17)',
      description:
        'Grip, set-up and a full swing, with games to keep it fun; a parent books and stays nearby. Good for: young golfers starting out or keen to improve',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 7000,
      priceFrom: false,
    },
  ],
} satisfies Preset;
