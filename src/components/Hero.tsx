import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { durationSpoken, firstOfKind, indexOrder, kindOf, minutesLabel, priceLabel, shortName } from '../lib/services';
import type { OpeningInfo } from '../lib/useOpening';
import { Emphasis } from './Emphasis';
import { Green } from './Green';
import { Print } from './Print';

/** imagesizes must match the preload in index.html (and the print's width in site.css). */
export const HERO_SIZES = '(min-width: 1200px) 11rem, (min-width: 640px) 10rem, 8.5rem';

interface HeroProps {
  values: SiteValues;
  ownerFields: string[];
  services: Resource<Service[]>;
  business: Business | null;
  opening: OpeningInfo;
  onBook: StartBooking;
}

/**
 * The first screen is a spread of the yardage book, two facing pages of card stock on the desk.
 * One page carries the words: a small label (what and where), the headline, one sentence, the main
 * action and a link to "Where are your shots going?", with the swing photograph taped in as a narrow
 * print. The facing page carries a drawn hole — tee, fairway, bunker, a green in contour rings round
 * the pin — and the live facts set as the book's yardage notes, keyed to the drawing: at the tee the
 * first lesson (length and fee), on the fairway the lowest fee, on the green today's open status.
 * Wide screens: the hole on the left page, the words on the right. Phones: the words page first.
 */
export function Hero({ values, ownerFields, services, business, opening, onBook }: HeroProps) {
  const photo = values['hero.photo'];
  const kicker = values['hero.kicker'].trim();
  const place = values['hero.place'].trim();
  const secondary = values['hero.secondary'].trim();
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__desk">
        <div className={`spread${photo ? '' : ' spread--no-print'}`}>
          <div className="spread__page spread__page--words">
            {(kicker || place) && (
              <p className="label hero__kicker">
                <Green />
                <span className="label__text">
                  {kicker}
                  {kicker && place && <span aria-hidden="true"> · </span>}
                  {kicker && place && <span className="sr-only">, </span>}
                  {place}
                </span>
              </p>
            )}
            {photo && <Print image={photo} sizes={HERO_SIZES} priority sample={!ownerFields.includes('hero.photo')} className="print--hero" />}
            <h1 id="hero-title" className="hero__title">
              <Emphasis text={values['hero.title']} />
            </h1>
            {values['hero.lede'] && <p className="hero__lede">{values['hero.lede']}</p>}
            <div className="hero__actions">
              <a className="btn btn--primary btn--large" href="#book" onClick={bookLink(onBook)}>
                {values['hero.cta']}
                <span className="btn__arrow" aria-hidden="true">
                  →
                </span>
              </a>
              {secondary && (
                <a className="text-link" href="#shots">
                  {secondary}
                </a>
              )}
            </div>
          </div>
          <div className="spread__page spread__page--hole">
            <YardagePage title={values['hero.card']} services={services} business={business} opening={opening} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** The drawn hole, from the tee at the foot of the page to the pin. Its three keys match the notes. */
function HoleDrawing() {
  return (
    <svg className="yardage__hole" viewBox="0 0 220 440" aria-hidden="true" focusable="false">
      {/* Rough contours. */}
      <path className="yardage__contour" d="M8 420C40 360 18 300 44 240S20 120 52 60 40 12 70 4" />
      <path className="yardage__contour" d="M212 430C180 370 204 300 178 240S198 130 170 70 186 18 160 6" />
      <path className="yardage__contour" d="M30 432C64 372 44 302 70 242S48 124 80 64" />
      {/* The fairway, bending left to the green. */}
      <path className="yardage__fairway" d="M96 384C82 330 78 286 92 246S132 176 126 132 100 92 104 70L148 66C156 96 170 132 164 176S124 244 122 282 132 352 140 384Z" />
      {/* Bunkers. */}
      <path className="yardage__sand" d="M150 104c10-6 22-2 24 8s-8 16-18 14-14-16-6-22Z" />
      <path className="yardage__sand" d="M70 214c8-6 18-4 20 4s-6 14-14 12-12-10-6-16Z" />
      {/* The green in contour rings, the pin and its flag. */}
      <path className="yardage__green" d="M78 58c0-20 24-34 52-34s46 14 46 32-22 34-50 34-48-12-48-32Z" />
      <path className="yardage__ring" d="M94 58c0-12 16-22 36-22s32 9 32 21-15 22-34 22-34-9-34-21Z" />
      <path className="yardage__ring" d="M110 58c0-6 9-11 20-11s18 5 18 11-8 11-19 11-19-5-19-11Z" />
      <path className="yardage__pin" d="M128 58V18" />
      <path className="yardage__flag" d="M129 18 150 26 129 34Z" />
      <circle className="yardage__cup" cx="128" cy="58" r="2.6" />
      {/* The tee box. */}
      <rect className="yardage__tee" x="104" y="392" width="34" height="22" rx="3" />
      {/* The shot line, tee to landing to pin. */}
      <path className="yardage__shot" d="M121 403C112 340 104 290 112 252S138 180 132 128 128 80 128 62" />
      {/* Carry marks and their yardages. */}
      <g className="yardage__carry">
        <path d="M150 300h22M152 214h22M156 132h22" />
        <text x="178" y="304">150</text>
        <text x="180" y="218">100</text>
        <text x="184" y="136">50</text>
      </g>
      {/* Keys: 1 the tee, 2 the landing on the fairway, 3 the green. */}
      <g className="yardage__key">
        <circle cx="72" cy="404" r="11" />
        <text x="72" y="408.5">1</text>
        <circle cx="62" cy="262" r="11" />
        <text x="62" y="266.5">2</text>
        <circle cx="58" cy="44" r="11" />
        <text x="58" y="48.5">3</text>
      </g>
    </svg>
  );
}

/**
 * The yardage page: the drawn hole and three live notes keyed to it — 1 at the tee, the first lesson
 * (the "start here" service: its name, length and fee); 2 on the fairway, the lowest adult fee
 * (juniors are left out when there is anything else, so the figure reads true for a grown-up golfer);
 * 3 on the green, today's open status. Notes are read tee first; on the page they stand bottom to top,
 * level with their keys.
 */
function YardagePage({ title, services, business, opening }: { title: string; services: Resource<Service[]>; business: Business | null; opening: OpeningInfo }) {
  const loading = services.status === 'loading';
  const locale = business?.locale ?? 'en-US';
  const list = services.status === 'ready' ? indexOrder(services.data) : [];
  const first = firstOfKind(list, 'start');
  const priced = list.filter((s) => (s.priceCents ?? 0) > 0);
  const adults = priced.filter((s) => kindOf(s) !== 'junior');
  const lowest = (adults.length ? adults : priced).sort((a, b) => (a.priceCents ?? 0) - (b.priceCents ?? 0))[0] ?? null;
  const heading = title.trim();
  return (
    <aside className={`yardage${loading ? ' yardage--loading' : ''}`} aria-label={heading || 'At a glance'} aria-busy={loading || undefined}>
      {heading && <p className="yardage__title">{heading}</p>}
      <div className="yardage__plot">
        <HoleDrawing />
        {!loading && (
          <ol className="yardage__notes" role="list">
            {first && (
              <li className="yard" data-key="1">
                <span className="yard__where" aria-hidden="true">
                  <span className="yard__key">1</span> Tee
                </span>
                <span className="yard__term">{shortName(first.name)}</span>
                <span className="yard__value">
                  <span aria-hidden="true">{minutesLabel(first.durationMinutes)}</span>
                  <span className="sr-only">{durationSpoken(first.durationMinutes)}</span>
                  <span className="yard__sep" aria-hidden="true">
                    ·
                  </span>
                  <span className="sr-only">, </span>
                  {priceLabel(first, locale)}
                </span>
              </li>
            )}
            {lowest && lowest !== first && (
              <li className="yard" data-key="2">
                <span className="yard__where" aria-hidden="true">
                  <span className="yard__key">2</span> Fairway
                </span>
                <span className="yard__term">Lessons from</span>
                <span className="yard__value">{priceLabel(lowest, locale).replace(/^from /, '')}</span>
              </li>
            )}
            {opening.status && (
              <li className="yard yard--status" data-key="3" data-open={opening.status.open}>
                <span className="yard__where" aria-hidden="true">
                  <span className="yard__key">3</span> Green
                </span>
                <span className="yard__term">
                  <span className="yard__dot" aria-hidden="true" />
                  {opening.status.text}
                </span>
              </li>
            )}
          </ol>
        )}
      </div>
    </aside>
  );
}
