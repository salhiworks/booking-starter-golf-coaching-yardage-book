import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { SectionLabel } from './Green';
import { Print } from './Print';

const lines = (text: string) =>
  text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

/** Where the plan's four keys sit: parking, check-in, the bay, the practice green. */
const KEYS = [
  { x: 432, y: 300 },
  { x: 250, y: 300 },
  { x: 74, y: 140 },
  { x: 40, y: 300 },
];

/**
 * The plan of the range, drawn from above like a page of the book: the field with its distance arcs,
 * the row of mats with the teaching bay lit at the far left, the practice green and bunker beside it,
 * the range shop and the car park, and the walk between them as a dashed line. Up to four keys — the
 * owner's own "Getting to the bay" lines, in order — are numbered on the drawing.
 */
function Plan({ keys }: { keys: number }) {
  return (
    <svg className="plan__drawing" viewBox="0 0 480 330" aria-hidden="true" focusable="false">
      {/* The range field and its distance arcs. */}
      <rect className="plan__field" x="0" y="0" width="480" height="150" />
      <path className="plan__arc" d="M18 150C60 92 150 64 250 64S430 100 470 150" />
      <path className="plan__arc" d="M30 150C90 40 200 18 300 22S444 70 478 112" />
      <g className="plan__target">
        <path d="M150 104V86M300 46V28" />
        <path className="plan__target-flag" d="M151 86l10 4-10 4ZM301 28l10 4-10 4Z" />
      </g>
      <g className="plan__carry">
        <text x="196" y="80">100</text>
        <text x="352" y="40">200</text>
      </g>
      {/* The range line and its mats; the teaching bay, far left, lit. */}
      <path className="plan__line" d="M40 158H468" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={i} className={i === 0 ? 'plan__bay plan__bay--lesson' : 'plan__bay'} x={56 + i * 50} y={164} width={38} height={26} rx={2} />
      ))}
      {/* The practice green and its bunker, a short walk from the bay. */}
      <path className="plan__green" d="M10 246c0-18 18-30 42-30s40 12 40 28-18 30-42 30-40-10-40-28Z" />
      <path className="plan__ring" d="M26 246c0-10 11-17 25-17s24 7 24 16-11 17-25 17-24-6-24-16Z" />
      <path className="plan__pin" d="M54 248V216" />
      <path className="plan__flag" d="M55 216l14 5-14 5Z" />
      <path className="plan__sand" d="M96 264c8-6 20-4 22 3s-6 13-15 11-14-8-7-14Z" />
      {/* The range shop and the car park. */}
      <rect className="plan__building" x="196" y="222" width="104" height="54" rx="3" />
      <path className="plan__door" d="M240 276h18" />
      <rect className="plan__lot" x="336" y="214" width="136" height="104" rx="4" />
      <path className="plan__stalls" d="M352 214v26M372 214v26M392 214v26M412 214v26M432 214v26M452 214v26M352 318v-26M372 318v-26M392 318v-26M412 318v-26M432 318v-26M452 318v-26" />
      {/* The walk: car park to the shop, the shop to the bay. */}
      <path className="plan__walk" d="M404 266H300M249 222C240 200 160 206 75 194" />
      {/* Keys. */}
      <g className="plan__keys">
        {KEYS.slice(0, keys).map((k, i) => (
          <g key={i}>
            <circle cx={k.x} cy={k.y} r="12" />
            <text x={k.x} y={k.y + 4.5}>
              {i + 1}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/**
 * The teaching tee: the label, a heading, a few sentences, who lessons are for (as pills), how golfers
 * under 18 book and what happens in bad weather — beside a drawn plan of the range: where to park,
 * where to check in, which mat is the bay and where the practice green is, keyed to the owner's own
 * lines, with the photograph of the bay taped onto the plan as a small print. No coach's name,
 * credentials, years or reviews unless the owner adds their own.
 */
export function Tee({ values, ownerFields }: { values: SiteValues; ownerFields: string[] }) {
  const photo = values['tee.photo'];
  const forList = lines(values['tee.for']);
  const planKeys = lines(values['tee.plan']).slice(0, KEYS.length);
  return (
    <section className="tee section" id="tee" aria-labelledby="tee-title">
      <div className="shell tee__layout">
        <div className="tee__words">
          <SectionLabel n={4} text={values['tee.label']} />
          <h2 id="tee-title" className="section-title" data-reveal="">
            <Emphasis text={values['tee.title']} />
          </h2>
          {values['tee.text'] && <p className="tee__text">{values['tee.text']}</p>}
          {forList.length > 0 && (
            <ul className="pills" role="list" aria-label="Lessons are for">
              {forList.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          )}
          {(values['tee.minors'] || values['tee.weather']) && (
            <dl className="tee__notes">
              {values['tee.minors'] && (
                <div>
                  <dt>Juniors</dt>
                  <dd>{values['tee.minors']}</dd>
                </div>
              )}
              {values['tee.weather'] && (
                <div>
                  <dt>Weather</dt>
                  <dd>{values['tee.weather']}</dd>
                </div>
              )}
            </dl>
          )}
        </div>
        <div className={`plan${photo ? '' : ' plan--no-print'}`} data-reveal="">
          {photo && <Print image={photo} sizes="(min-width: 960px) 17rem, 44vw" sample={!ownerFields.includes('tee.photo')} className="print--tee" />}
          <Plan keys={planKeys.length} />
          {planKeys.length > 0 && (
            <ol className="plan__legend" role="list" aria-label="Getting to the bay">
              {planKeys.map((l, i) => (
                <li key={`${i}-${l}`}>
                  <span className="plan__n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span>{l}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  );
}
