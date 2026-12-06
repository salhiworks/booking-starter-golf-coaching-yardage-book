import type { DemoConfig } from './engine';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes — a first name, where the shots go, a goal; never
 * anything sensitive.
 */
export const demoConfig: DemoConfig = {
  id: 'golf-coaching-yardage-book',
  preset: sitePreset,
  business: {
    name: 'Lowpoint Golf Coaching',
    timezone: 'America/Chicago',
    email: 'lessons@lowpoint-golf.example',
    phone: '+1 214-555-0147',
    address: 'Teaching tee, Bay 1 · Northlake Range, 2950 Lakeview Drive, Dallas, TX 75218',
  },
  ownerEmail: 'owner@lowpoint-golf.example',
  referencePrefix: 'LP',
  sampleNotes: [
    'Shots going: Off the tee. Mostly a slice with the driver, irons are fine.',
    'Played for years, stopped for a while — would like a check-up before the season.',
    'Booking for my son, Eli (14) — he has been hitting balls with friends since summer.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Daniel Whitaker', email: 'daniel.whitaker@example.com', phone: '+1 214 555 0112' },
    { name: 'Rosa Medina', email: 'rosa.medina@example.com', phone: '+1 214 555 0126' },
    { name: 'Kevin Tran', email: 'kevin.tran@example.com', phone: '+1 214 555 0133' },
    { name: 'Alicia Grant', email: 'alicia.grant@example.com', phone: '+1 214 555 0148' },
    { name: 'Brett Sullivan', email: 'brett.sullivan@example.com', phone: '+1 214 555 0150' },
    { name: 'Naomi Feld', email: 'naomi.feld@example.com', phone: '+1 214 555 0161' },
    { name: 'Marcus Bell', email: 'marcus.bell@example.com', phone: '+1 214 555 0174' },
    { name: 'Hiro Tanaka', email: 'hiro.tanaka@example.com', phone: '+1 214 555 0187' },
    { name: 'Jenna Cole', email: 'jenna.cole@example.com', phone: '+1 214 555 0195' },
    { name: 'Omar Haddad', email: 'omar.haddad@example.com', phone: '+1 214 555 0109' },
  ],
};
