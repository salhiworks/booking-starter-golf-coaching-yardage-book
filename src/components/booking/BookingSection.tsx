import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../../App';
import type { SiteValues } from '../../lib/content';
import { engine } from '../../lib/engine';
import type { Resource } from '../../lib/resource';
import { Emphasis } from '../Emphasis';
import { bookLink } from '../../lib/bookLink';
import { Notice } from '../Notice';
import { ContactInstead } from './ContactInstead';
import { SectionLabel } from '../Green';

interface BookingSectionProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * #book on the page, a petrol band laid out as a scorecard row: the label, the heading and a line,
 * then booking as three holes — choose a lesson, pick a time, confirm — and the button standing at the
 * end of the row as the flag on the green. While online booking is not possible the row gives way to
 * why, with the coach's contact details; every Book button lands here in that case.
 */
export function BookingSection({ values, business, services, onRetry, onBook }: BookingSectionProps) {
  return (
    <section id="book" className="book section" aria-labelledby="book-title">
      <div className="shell">
        <header className="book__head">
          <SectionLabel n={6} text={values['book.label']} tone="dark" />
          <h2 id="book-title" className="section-title book__title" data-reveal="">
            <Emphasis text={values['book.title']} />
          </h2>
          {values['book.intro'] && <p className="book__intro">{values['book.intro']}</p>}
        </header>
        <div className="book__body">
          <BookingBody business={business} services={services} onRetry={onRetry} onBook={onBook} />
        </div>
      </div>
    </section>
  );
}

function BookingBody({ business, services, onRetry, onBook }: Omit<BookingSectionProps, 'values'>) {
  const notConfigured =
    engine.mode === 'unconfigured' ||
    (business.status === 'error' && business.error.code === 'NOT_CONFIGURED') ||
    (services.status === 'error' && services.error.code === 'NOT_CONFIGURED');
  if (notConfigured) {
    return (
      <ContactInstead
        business={business.status === 'ready' ? business.data : null}
        title="Online booking is not available yet"
        text="We're setting up online booking. In the meantime, please call or email to book a lesson."
      />
    );
  }

  if (business.status === 'loading' || services.status === 'loading') {
    return (
      <div className="book__loading" aria-busy="true">
        <p className="sr-only" role="status">
          Loading…
        </p>
        <span className="skeleton skeleton--row" aria-hidden="true" />
        <span className="skeleton skeleton--row" aria-hidden="true" />
        <span className="skeleton skeleton--row" aria-hidden="true" />
      </div>
    );
  }

  const failed = business.status === 'error' ? business.error : services.status === 'error' ? services.error : null;
  if (failed) {
    if (failed.code === 'SCHEMA_MISSING' || failed.code === 'SCHEMA_INCOMPATIBLE') {
      return (
        <ContactInstead
          business={business.status === 'ready' ? business.data : null}
          title="Online booking is temporarily unavailable"
          text="Please call or email and we'll find you a time."
        />
      );
    }
    return (
      <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
        <p>{failed.code === 'NETWORK' ? "We couldn't reach the booking system. Please check your connection." : "We couldn't load the booking calendar just now."}</p>
      </Notice>
    );
  }

  if (business.status !== 'ready' || services.status !== 'ready') return null;

  if (!business.data.policies.onlineBookingEnabled) {
    return (
      <ContactInstead
        business={business.data}
        title="Book by phone or email for now"
        text="Online booking is switched off at the moment. Call or email and we'll find you a time."
      />
    );
  }

  if (services.data.length === 0) {
    return (
      <ContactInstead
        business={business.data}
        title="Online booking opens soon"
        text="Lessons aren't listed online yet. Call or email and we'll find you a time."
      />
    );
  }

  const auto = business.data.policies.autoConfirm;
  return (
    <div className="book__how">
      <p className="book__rowhead" aria-hidden="true">
        Hole
      </p>
      <ol className="book__steps">
        <li>
          <span className="book__n" aria-hidden="true">1</span>
          <span className="book__step">Choose a lesson</span>
          <span className="book__text">A first assessment or a lesson — each with its real length and fee, paid at the tee.</span>
        </li>
        <li>
          <span className="book__n" aria-hidden="true">2</span>
          <span className="book__step">Pick a time</span>
          <span className="book__text">Only times the coach is really free are shown, in the coach’s local time.</span>
        </li>
        <li>
          <span className="book__n" aria-hidden="true">3</span>
          {auto ? (
            <>
              <span className="book__step">Confirm it’s you</span>
              <span className="book__text">
                {__BOOKING_DEMO__
                  ? 'In this demo no email is sent: any 6 digits confirm it.'
                  : 'We email you a 6-digit code — no account, no password.'}
              </span>
            </>
          ) : (
            <>
              {/* The coach confirms each booking: the last step sends a request, and says so. */}
              <span className="book__step">Send your request</span>
              <span className="book__text">
                {__BOOKING_DEMO__
                  ? 'In this demo no email is sent: any 6 digits send it, and you confirm it yourself in the dashboard.'
                  : 'A 6-digit email code sends it — no account needed. The coach reads your request and confirms by email.'}
              </span>
            </>
          )}
        </li>
      </ol>
      {/* The flag on the green: the pin and its pennant, the button at the foot of the pin. */}
      <div className="book__flag">
        <svg className="book__pin" viewBox="0 0 64 120" aria-hidden="true" focusable="false">
          <ellipse cx="22" cy="110" rx="20" ry="6" />
          <path className="book__pole" d="M22 110V8" />
          <path className="book__pennant" d="M24 9 60 22 24 35Z" />
        </svg>
        <a className="btn btn--primary btn--large" href="#book" onClick={bookLink(onBook)}>
          Choose a lesson
          <span className="btn__arrow" aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </div>
  );
}
