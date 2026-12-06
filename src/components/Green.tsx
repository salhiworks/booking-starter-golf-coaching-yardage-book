/**
 * The one ornament, small: a green as a yardage book draws it — contour rings round a pin, a yellow
 * flag on the pin. Used beside every section label. Decorative.
 */
export function Green({ className }: { className?: string }) {
  return (
    <svg className={`green ${className ?? ''}`} viewBox="0 0 40 28" width="40" height="28" aria-hidden="true" focusable="false">
      <path className="green__ring" d="M3.5 18.5c0-5.4 7.3-9 16.8-9s16.2 3.4 16.2 8.4-7.6 8.6-17 8.6S3.5 23.6 3.5 18.5Z" />
      <path className="green__ring" d="M10.2 18.6c0-3 4.5-5 10.3-5s9.5 1.9 9.5 4.7-4.3 4.9-10 4.9-9.8-1.6-9.8-4.6Z" />
      <path className="green__pin" d="M21 19.5V2.5" />
      <path className="green__flag" d="M21.8 3 29 6.1l-7.2 3.1Z" />
      <circle className="green__hole" cx="21" cy="19.5" r="1.3" />
    </svg>
  );
}

/**
 * A section opens with a small label: the ringed green, the section's number in mono (like a hole's
 * number on its page of the book) and two to four words. Plain text, read before the heading.
 */
export function SectionLabel({ n, text, tone }: { n?: number; text: string; tone?: 'dark' }) {
  const t = text.trim();
  if (!t) return null;
  return (
    <p className={`label${tone ? ` label--${tone}` : ''}`} data-reveal="">
      <Green />
      {n !== undefined && (
        <span className="label__n" aria-hidden="true">
          {String(n).padStart(2, '0')}
        </span>
      )}
      <span className="label__text">{t}</span>
    </p>
  );
}
