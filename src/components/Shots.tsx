import { useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { KIND_LABEL, durationSpoken, kindOf, minutesLabel, priceTerms, serviceFor, splitDescription } from '../lib/services';
import { Emphasis } from './Emphasis';
import { SectionLabel } from './Green';
import { Hole } from './Hole';
import { zoneOf } from '../lib/zone';

interface ShotsProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

/** The chosen answer as a booking-note line, so the coach knows where to start. */
const shotsNote = (answer: string) => `Shots going: ${answer.trim()}`;

/**
 * "Where are your shots going?" — on the petrol band, the answers in the visitor's own words as a tab
 * list (arrow keys, Home, End), one hole drawn from above with the part each answer is about lit in
 * the accent and a shot line drawn to it, and a card: what it looks like, what usually helps, and the
 * lesson that fits (`serviceFor`: the owner names it) with its LIVE length and fee and Book — which
 * writes "Shots going: Around the green" into the booking note. An answer whose lesson isn't offered
 * (renamed or removed in the dashboard) keeps its words but loses its Book; with no answers the section
 * is hidden. An illustration, never a diagnosis; nothing here promises a score.
 */
export function Shots({ values, services, business, onBook }: ShotsProps) {
  const items = values['shots.items'];
  const list = services.status === 'ready' ? services.data : [];
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  if (items.length === 0) return null;
  const index = Math.min(active, items.length - 1);
  const item = items[index];
  const service = serviceFor(list, item.lesson);
  const locale = business?.locale ?? 'en-US';
  const price = service ? priceTerms(service, locale) : null;
  const goodFor = service ? splitDescription(service.description).goodFor : null;

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = items.length - 1;
    // Move from the tab that has focus (normally the selected one: the list is one tab stop).
    const from = tabs.current.indexOf(e.currentTarget);
    const at = from >= 0 ? from : index;
    const moves: Record<string, number> = {
      ArrowRight: at === last ? 0 : at + 1,
      ArrowDown: at === last ? 0 : at + 1,
      ArrowLeft: at === 0 ? last : at - 1,
      ArrowUp: at === 0 ? last : at - 1,
      Home: 0,
      End: last,
    };
    if (!(e.key in moves)) return;
    e.preventDefault();
    const next = moves[e.key];
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="shots section" id="shots" aria-labelledby="shots-title">
      <div className="shell">
        <header className="shots__head">
          <SectionLabel n={1} text={values['shots.label']} tone="dark" />
          <h2 id="shots-title" className="section-title" data-reveal="">
            <Emphasis text={values['shots.title']} />
          </h2>
          {values['shots.intro'] && <p className="section-intro">{values['shots.intro']}</p>}
        </header>

        <div className="shots__board">
          <div className="answers" role="tablist" aria-orientation="vertical" aria-label="Where your shots are going">
            {items.map((it, i) => (
              <button
                key={`${i}-${it.answer}`}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${i}`}
                aria-selected={i === index}
                aria-controls={`${id}-panel`}
                tabIndex={i === index ? 0 : -1}
                className="answer"
                onClick={() => setActive(i)}
                onKeyDown={onKey}
              >
                <span className="answer__n" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="answer__text">{it.answer}</span>
              </button>
            ))}
          </div>

          <div className="shots__drawing">
            <Hole zone={zoneOf(item.answer)} />
          </div>

          <div className="shot-card" id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${index}`} key={index}>
            <h3 className="shot-card__answer">{item.answer}</h3>
            {item.problem && <p className="shot-card__problem">{item.problem}</p>}
            {item.helps && (
              <p className="shot-card__helps">
                <span className="shot-card__label">What usually helps</span>
                {item.helps}
              </p>
            )}
            <div className="shot-card__lesson">
              <p className="shot-card__kind">
                <span aria-hidden="true">Lesson · </span>
                {service ? KIND_LABEL[kindOf(service)] : 'Lesson'}
              </p>
              <p className="shot-card__name">{service ? service.name : item.lesson}</p>
              {goodFor && <p className="shot-card__for">Good for: {goodFor}</p>}
              {service && price && (
                <div className="shot-card__foot">
                  <dl className="shot-card__figures">
                    <div>
                      <dt>On the tee</dt>
                      <dd>
                        <span aria-hidden="true">{minutesLabel(service.durationMinutes)}</span>
                        <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>
                      </dd>
                    </div>
                    <div>
                      <dt>{price.label}</dt>
                      <dd>{price.amount}</dd>
                    </div>
                  </dl>
                  <a className="btn btn--primary" href="#book" onClick={bookLink(onBook, service.id, shotsNote(item.answer))}>
                    Book this<span className="sr-only">: {service.name}</span>
                    <span className="btn__arrow" aria-hidden="true">
                      →
                    </span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
        {values['shots.note'] && <p className="shots__note">{values['shots.note']}</p>}
      </div>
    </section>
  );
}
