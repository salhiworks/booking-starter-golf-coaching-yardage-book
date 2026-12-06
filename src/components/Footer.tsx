import type { Business } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { telHref } from '../lib/contact';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import { NAV } from '../lib/nav';

const YEAR = new Date().getFullYear();

/** The pin flag on its green — the footer's one ornament. Decorative. */
function Flag() {
  return (
    <svg className="site-footer__flag" viewBox="0 0 64 96" aria-hidden="true" focusable="false">
      <ellipse cx="30" cy="84" rx="28" ry="9" />
      <ellipse cx="32" cy="84.5" rx="15" ry="4.5" />
      <path className="site-footer__pin" d="M30 84V6" />
      <path className="site-footer__pennant" d="M32 7 62 19 32 31Z" />
    </svg>
  );
}

/**
 * The footer is the last line of the card: a petrol strip ruled into cells like a scorecard — the
 * pin flag with the name at its ordinary size and the line under it, the page's sections, the contact
 * details and the Book button as the last cell — then the © line and the owner's login.
 */
export function Footer({ values, business, onBook }: { values: SiteValues; business: Business | null; onBook: StartBooking }) {
  const contact = business?.contact;
  const name = business?.name ?? values['brand.wordmark'];
  return (
    <footer className="site-footer">
      <div className="site-footer__card">
        <div className="site-footer__cell site-footer__brand">
          <Flag />
          <div>
            <p className="site-footer__name">{values['brand.wordmark']}</p>
            {values['footer.tagline'] && <p className="site-footer__tagline">{values['footer.tagline']}</p>}
          </div>
        </div>
        <nav className="site-footer__cell site-footer__col" aria-label="Footer">
          <p className="site-footer__label">On this page</p>
          <ul role="list">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        {contact && (contact.address || contact.phone || contact.email) && (
          <div className="site-footer__cell site-footer__col">
            <p className="site-footer__label">Contact</p>
            <address className="site-footer__contact">
              {contact.address && <span className="prewrap">{contact.address}</span>}
              {contact.phone && <a href={telHref(contact.phone)}>{contact.phone}</a>}
              {contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}
            </address>
          </div>
        )}
        <div className="site-footer__cell site-footer__cta">
          <a className="btn btn--primary" href="#book" onClick={bookLink(onBook)}>
            {values['hero.cta']}
            <span className="btn__arrow" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </div>
      <div className="site-footer__meta">
        <p>
          © {YEAR} {name}
        </p>
        <a className="site-footer__staff" href="/admin/">
          Owner login
        </a>
      </div>
    </footer>
  );
}
