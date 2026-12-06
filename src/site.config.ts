/**
 * This website's identity — the ONE place for its name, time zone and the
 * placeholder contact details shown in preview mode (`npm run dev` without
 * Supabase). Everything the owner manages (lessons, prices, hours, real
 * contact details, text and photos) lives in the dashboard at /admin/.
 */
export const SITE = {
  /** The business name. The dashboard's Business page overrides it once connected. */
  name: 'Lowpoint Golf Coaching',
  /** IANA time zone of the business. */
  timezone: 'America/Chicago',
  /** Fictional contact details for preview mode only. */
  previewContact: {
    email: 'lessons@lowpoint-golf.example',
    phone: '+1 214-555-0147',
    address: 'Teaching tee, Bay 1 · Northlake Range, 2950 Lakeview Drive, Dallas, TX 75218',
  },
};
