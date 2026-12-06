import { weekdayOf } from '@profitstudio/booking-engine';
import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import { dayColumns } from '../lib/hours';
import type { OpeningInfo } from '../lib/useOpening';
import type { Resource } from '../lib/resource';
import { telHref } from '../lib/contact';
import { engine } from '../lib/engine';
import { Notice } from './Notice';
import { SectionLabel } from './Green';
import { Print } from './Print';
import { Emphasis } from './Emphasis';

/** The Live Demo and preview mode show a fictional coach: say so next to the details. */
const SAMPLE_BUSINESS = __BOOKING_DEMO__ || engine.mode === 'preview';

interface VisitProps {
  values: SiteValues;
  ownerFields: string[];
  business: Resource<Business>;
  opening: OpeningInfo;
  onRetry: () => void;
}

/**
 * Visit: the label, the heading and (in the demo) the sample note; then the lesson hours as a
 * scorecard — the days of the week as its holes, each column open or closed, today's column marked —
 * beside the address, the way in and the owner's photograph of the range taped in as a small print.
 */
export function Visit({ values, ownerFields, business, opening, onRetry }: VisitProps) {
  const photo = values['visit.photo'];
  return (
    <section id="visit" className="visit section" aria-labelledby="visit-title">
      <div className="shell">
        <header className="visit__head">
          <SectionLabel n={7} text={values['visit.label']} />
          <h2 id="visit-title" className="section-title" data-reveal="">
            <Emphasis text={values['visit.title']} />
          </h2>
          {SAMPLE_BUSINESS && (
            <p className="sample-note">
              <span className="tag">Sample</span>
              {__BOOKING_DEMO__ ? 'This demo shows a fictional coach' : 'Preview shows a fictional coach'} — the range, address, phone and email are
              examples.
            </p>
          )}
        </header>
        <div className="visit__grid">
          <BusinessColumns business={business} opening={opening} onRetry={onRetry} />
          {(values['visit.note'] || photo) && (
            <div className={`visit__col visit__way${photo ? '' : ' visit__way--text'}`}>
              {photo && (
                <Print image={photo} sizes="(min-width: 960px) 9rem, 7.5rem" sample={!ownerFields.includes('visit.photo')} className="print--visit" />
              )}
              {values['visit.note'] && (
                <>
                  <h3>Finding the tee</h3>
                  <p className="prewrap">{values['visit.note']}</p>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** A time on the card: the figures, the AM/PM under them (or the figures alone on a 24-hour clock). */
function ClockShort({ parts }: { parts: { time: string; period: string } }) {
  return (
    <span aria-hidden="true">
      {parts.time}
      {parts.period && <span className="hours-card__p">{parts.period}</span>}
    </span>
  );
}

function BusinessColumns({ business, opening, onRetry }: Omit<VisitProps, 'values' | 'ownerFields'>) {
  if (business.status === 'loading') {
    return (
      <>
        <div className="visit__col visit__hours" aria-busy="true">
          <h3>Lesson hours</h3>
          <span className="skeleton skeleton--row" />
          <span className="skeleton skeleton--row" />
        </div>
        <div className="visit__col" aria-busy="true">
          <h3>Find us</h3>
          <span className="skeleton skeleton--row" />
        </div>
      </>
    );
  }
  if (business.status === 'error') {
    if (business.error.code === 'NOT_CONFIGURED') {
      return (
        <div className="visit__col">
          <h3>Lesson hours</h3>
          <p className="quiet-state">Lesson hours and contact details will be listed here soon.</p>
        </div>
      );
    }
    return (
      <div className="visit__col">
        <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
          <p>We couldn't load the hours just now.</p>
        </Notice>
      </div>
    );
  }

  const b = business.data;
  const days = dayColumns(b.openingHours, b.locale);
  const todayWeekday = opening.today ? weekdayOf(opening.today) : null;
  const { address, phone, email } = b.contact;
  return (
    <>
      <div className="visit__col visit__hours">
        <h3>Lesson hours</h3>
        {opening.status && (
          <p className="open-status" data-open={opening.status.open}>
            <span className="open-status__dot" aria-hidden="true" />
            {opening.status.text}
          </p>
        )}
        <div className="hours-card">
          <table className="hours-card__table">
            <caption className="sr-only">Lesson hours by day of the week</caption>
            <thead>
              <tr>
                <th scope="row" className="hours-card__corner">
                  Day
                </th>
                {days.map((d) => {
                  const isToday = todayWeekday === d.weekday;
                  return (
                    <th scope="col" key={d.weekday} className={isToday ? 'is-today' : undefined}>
                      <span className="hours-card__hole" aria-hidden="true">
                        {d.weekday}
                      </span>
                      <abbr title={d.long}>{d.short}</abbr>
                      {isToday && <span className="sr-only"> (today)</span>}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {(['opens', 'closes'] as const).map((row) => (
                <tr key={row}>
                  <th scope="row">{row === 'opens' ? 'Opens' : 'Closes'}</th>
                  {days.map((d) => (
                    <td key={d.weekday} className={`${todayWeekday === d.weekday ? 'is-today' : ''}${d.ranges.length ? '' : ' is-closed'}`.trim() || undefined}>
                      {d.ranges.length ? (
                        d.ranges.map((r, i) => (
                          <span className="hours-card__time" key={i}>
                            <ClockShort parts={row === 'opens' ? r.startShort : r.endShort} />
                            <span className="sr-only">{row === 'opens' ? r.start : r.end}</span>
                          </span>
                        ))
                      ) : (
                        <>
                          <span aria-hidden="true">–</span>
                          <span className="sr-only">Closed</span>
                        </>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {opening.changes.length > 0 && (
          <div className="hours-changes">
            <h4>Changes in the next two weeks</h4>
            <ul role="list">
              {opening.changes.map((change) => (
                <li key={change.date}>
                  <span>{change.label}</span> <span>{change.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="visit__col visit__address">
        <h3>Address</h3>
        <address className="contact">
          <span className="contact__name">{b.name}</span>
          {address && <span className="prewrap">{address}</span>}
          {phone && (
            <a href={telHref(phone)}>
              <span className="sr-only">Phone: </span>
              {phone}
            </a>
          )}
          {email && (
            <a href={`mailto:${email}`}>
              <span className="sr-only">Email: </span>
              {email}
            </a>
          )}
        </address>
        {address && (
          <a
            className="link-button contact__directions"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get directions<span className="sr-only"> (opens a map in a new tab)</span>
          </a>
        )}
      </div>
    </>
  );
}
