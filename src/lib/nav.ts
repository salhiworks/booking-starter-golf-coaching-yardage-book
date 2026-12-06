/** The page's sections, in order — the header, the phone menu and the footer all list these. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#shots', label: 'Your shots' },
  { href: '#lessons', label: 'Lessons & fees' },
  { href: '#method', label: 'How a lesson goes' },
  { href: '#tee', label: 'The teaching tee' },
  { href: '#questions', label: 'Questions', header: false },
  { href: '#visit', label: 'Visit' },
];
