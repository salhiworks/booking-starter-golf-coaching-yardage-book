/**
 * The mark: a pin flag standing on a green drawn as a yardage book draws it — two contour rings round
 * the hole. Decorative (the name beside it is the text).
 */
export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false">
      <ellipse cx="16" cy="24" rx="13" ry="5.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <ellipse cx="17" cy="24.2" rx="7" ry="2.8" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <path d="M16 24V4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path className="mark__flag" d="M16.9 4.5 26 8.2l-9.1 3.7Z" />
    </svg>
  );
}
