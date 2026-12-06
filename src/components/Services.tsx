import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { KIND_LABEL, durationSpoken, indexOrder, kindOf, minutesLabel, priceTerms, splitDescription } from '../lib/services';
import { Emphasis } from './Emphasis';
import { SectionLabel } from './Green';
import { Notice } from './Notice';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * Lessons & fees, set as a golf SCORECARD: a white card ruled in ink, a petrol header row (Lesson ·
 * Length · Fee), one row per engine service in page order (the first-lesson assessment first, with a
 * yellow "Start here" tag). Each row: its number, the name, the kind, the description's first part and
 * its "Good for" line, the length and fee in mono, and "Book" — the whole row is the link. Under the
 * card: how regulars book, and how lessons are paid. Every figure is live from the engine.
 * Phones: each row stacks, the length and fee side by side under the words.
 */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-US';
  return (
    <section className="lessons section" id="lessons" aria-labelledby="lessons-title">
      <div className="shell">
        <header className="lessons__head">
          <div>
            <SectionLabel n={2} text={values['lessons.label']} />
            <h2 id="lessons-title" className="section-title" data-reveal="">
              <Emphasis text={values['lessons.title']} />
            </h2>
          </div>
          {values['lessons.intro'] && <p className="section-intro">{values['lessons.intro']}</p>}
        </header>

        {services.status === 'loading' && (
          <div className="card-sheet card-sheet--loading" aria-busy="true">
            <p className="sr-only" role="status">
              Loading lessons…
            </p>
            <span className="skeleton skeleton--block" aria-hidden="true" />
          </div>
        )}
        {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
          <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
            <p>We couldn’t load the lessons just now.</p>
          </Notice>
        )}
        {services.status === 'ready' && services.data.length > 0 && (
          <div className="card-sheet" data-reveal="">
            <div className="card-sheet__head" aria-hidden="true">
              <span>No.</span>
              <span>Lesson</span>
              <span>Length</span>
              <span>Fee</span>
              <span />
            </div>
            <ul className="card-sheet__rows" role="list">
              {indexOrder(services.data).map((s, i) => {
                const kind = kindOf(s);
                const price = priceTerms(s, locale);
                const { lead, goodFor } = splitDescription(s.description);
                return (
                  <li className={`row${kind === 'start' ? ' row--start' : ''}`} key={s.id}>
                    <a className="row__link" href="#book" onClick={bookLink(onBook, s.id)}>
                      <span className="row__n" aria-hidden="true">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="row__words">
                        <span className="row__kind">{KIND_LABEL[kind]}</span>
                        <span className="row__name">{s.name}</span>
                        {lead && <span className="row__text">{lead}</span>}
                        {goodFor && (
                          <span className="row__for">
                            <span className="row__for-label">Good for</span> {goodFor}
                          </span>
                        )}
                      </span>
                      <span className="row__fig row__len">
                        <span className="row__fig-label">Length</span>
                        <span aria-hidden="true">{minutesLabel(s.durationMinutes)}</span>
                        <span className="sr-only">{durationSpoken(s.durationMinutes)}</span>
                      </span>
                      <span className="row__fig row__fee">
                        <span className="row__fig-label">{price.label}</span>
                        {price.kind === 'from' && <span className="row__from">from </span>}
                        {price.amount}
                      </span>
                      <span className="row__book">
                        Book<span className="sr-only"> {s.name}</span> <span aria-hidden="true">→</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
        {(values['lessons.weekly'] || values['lessons.footnote']) && (
          <div className="lessons__foot">
            {values['lessons.weekly'] && <p className="lessons__weekly">{values['lessons.weekly']}</p>}
            {values['lessons.footnote'] && <p className="lessons__small">{values['lessons.footnote']}</p>}
          </div>
        )}
      </div>
    </section>
  );
}
