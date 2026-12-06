import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { SectionLabel } from './Green';
import { Photo } from './Photo';

/**
 * How a lesson goes: the routine in a few steps strung along a dashed shot line, each with its marker
 * in mono (0′, 10′, 25′, End) — beside a wide photograph of a lesson moment. No promised score or pace.
 */
export function Method({ values, ownerFields }: { values: SiteValues; ownerFields: string[] }) {
  const items = values['method.items'];
  const photo = values['method.photo'];
  return (
    <section className={`method section${photo ? '' : ' method--text'}`} id="method" aria-labelledby="method-title">
      <div className="shell method__grid">
        <div className="method__body">
          <SectionLabel n={3} text={values['method.label']} />
          <h2 id="method-title" className="section-title" data-reveal="">
            <Emphasis text={values['method.title']} />
          </h2>
          {items.length > 0 && (
            <ol className="routine" role="list">
              {items.map((item, i) => (
                <li className="routine__step" key={`${i}-${item.title}`} data-reveal="">
                  <span className="routine__marker" aria-hidden="true">
                    {item.marker.trim() || String(i + 1)}
                  </span>
                  <div className="routine__body">
                    <h3 className="routine__title">{item.title}</h3>
                    {item.text && <p className="routine__text">{item.text}</p>}
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
        {photo && (
          <figure className="method__photo" data-reveal="">
            <Photo image={photo} sizes="(min-width: 960px) 46vw, 100vw" />
            {!ownerFields.includes('method.photo') && <figcaption className="photo-label">Sample photo</figcaption>}
          </figure>
        )}
      </div>
    </section>
  );
}
