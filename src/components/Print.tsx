import type { SiteImage } from '@profitstudio/booking-engine';
import { Photo } from './Photo';

/**
 * A photograph as a yardage book keeps one: a small print with a paper border, taped onto the page
 * at a slight angle. Used on the first screen, on the plan of the teaching tee and beside the address.
 * The frame's aspect ratio comes from the modifier class, so an owner's replacement never breaks it.
 */
export function Print({ image, sizes, sample, className, priority }: { image: SiteImage; sizes: string; sample: boolean; className?: string; priority?: boolean }) {
  return (
    <figure className={`print ${className ?? ''}`}>
      <Photo image={image} sizes={sizes} priority={priority} className="print__frame" />
      {sample && <figcaption className="photo-label">Sample photo</figcaption>}
    </figure>
  );
}
