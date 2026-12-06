/**
 * The part of the hole an answer in "Where are your shots going?" is about — read from the visitor's
 * own words, so an owner who rewrites the answers still gets a sensible drawing.
 */
export type Zone = 'tee' | 'approach' | 'around' | 'green' | 'distances' | 'whole';

/** Which part of the hole the visitor's words name. Anything else lights the whole hole. */
export function zoneOf(answer: string): Zone {
  const a = answer.toLowerCase();
  if (/\b(on the green|putt\w*|greens?)\b/.test(a) && !/\b(into|around)\b/.test(a)) return 'green';
  if (/\b(around|chip\w*|pitch\w*|bunkers?|sand|short game|wedges?)\b/.test(a)) return 'around';
  if (/\b(into|approach\w*|irons?|second shots?)\b/.test(a)) return 'approach';
  if (/\b(tee|drive\w*|driver|woods?|long game)\b/.test(a)) return 'tee';
  if (/\b(distances?|yardages?|gapping|how far|clubs?|carry)\b/.test(a)) return 'distances';
  return 'whole';
}
