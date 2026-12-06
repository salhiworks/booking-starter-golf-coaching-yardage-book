import type { Zone } from '../lib/zone';

/**
 * One hole drawn from above, as a yardage book draws it: the tee, a fairway bending to a green with
 * contour rings, three bunkers and yardage markers. The part of the hole an answer is about is lit in
 * the accent, and a dashed shot line is drawn to it. Decorative (the answer card beside it is the text).
 */
const SHOT: Record<Zone, string> = {
  tee: 'M166 432 C 140 380 126 330 138 286',
  approach: 'M138 286 C 150 220 176 150 204 98',
  around: 'M258 132 C 246 112 226 100 206 96',
  green: 'M168 112 C 180 104 192 99 205 96',
  distances: 'M166 432 C 140 380 126 330 138 286 C 150 220 176 150 204 98',
  whole: 'M166 432 C 140 380 126 330 138 286 C 150 220 176 150 204 98',
};
const START: Record<Zone, [number, number]> = {
  tee: [166, 432],
  approach: [138, 286],
  around: [258, 132],
  green: [168, 112],
  distances: [166, 432],
  whole: [166, 432],
};
const MARKERS = [
  { y: 330, x: 108, n: '250' },
  { y: 270, x: 112, n: '200' },
  { y: 210, x: 134, n: '150' },
  { y: 152, x: 160, n: '100' },
];

export function Hole({ zone }: { zone: Zone }) {
  const [sx, sy] = START[zone];
  return (
    <svg className={`hole hole--${zone}`} viewBox="0 0 320 470" aria-hidden="true" focusable="false">
      {/* Contour lines of the land, faint. */}
      <g className="hole__land">
        <path d="M20 452c40-30 70-90 60-160S110 150 90 70" />
        <path d="M300 440c-30-40-40-110-20-170s10-140-30-210" />
        <path d="M44 470c30-50 46-110 34-180" />
      </g>
      <g className={`hole__part${zone === 'whole' ? ' is-lit' : ''}`}>
        <path className="hole__fairway" d="M124 418 C 98 360 92 304 108 254 C 122 210 150 188 160 150 C 170 132 214 128 232 146 C 240 196 210 226 196 264 C 182 304 186 360 208 418 C 182 428 150 428 124 418 Z" />
      </g>
      <g className="hole__bunkers">
        <path className={`hole__sand${zone === 'around' ? ' is-lit' : ''}`} d="M128 118c-8-12 2-26 14-24s14 12 8 20-14 14-22 4Z" />
        <path className={`hole__sand${zone === 'around' ? ' is-lit' : ''}`} d="M244 124c6-10 22-10 26 0s-4 20-14 18-16-8-12-18Z" />
        <path className="hole__sand" d="M86 300c-4-14 6-24 16-22s10 16 4 24-16 10-20-2Z" />
      </g>
      {/* Around the green: a lit band round the green and its bunkers. */}
      <ellipse className={`hole__fringe${zone === 'around' ? ' is-lit' : ''}`} cx="198" cy="100" rx="76" ry="56" />
      <g className={`hole__green${zone === 'green' || zone === 'approach' ? ' is-lit' : ''}${zone === 'approach' ? ' is-target' : ''}`}>
        <ellipse className="hole__putting" cx="198" cy="100" rx="48" ry="36" />
        <path className="hole__ring" d="M162 102c0-14 16-24 38-24s34 10 34 22-16 24-36 24-36-8-36-22Z" />
        <path className="hole__ring" d="M182 98c0-7 8-12 20-12s18 5 18 11-8 12-19 12-19-4-19-11Z" />
      </g>
      {/* The landing area of a good drive, and the approach area short of the green. */}
      <ellipse className={`hole__zone${zone === 'tee' ? ' is-lit' : ''}`} cx="138" cy="286" rx="30" ry="20" />
      <ellipse className={`hole__zone${zone === 'approach' ? ' is-lit' : ''}`} cx="170" cy="182" rx="22" ry="16" />
      <rect className={`hole__tee${zone === 'tee' || zone === 'whole' || zone === 'distances' ? ' is-lit' : ''}`} x="148" y="428" width="38" height="16" rx="2" />
      <g className={`hole__markers${zone === 'distances' ? ' is-lit' : ''}`}>
        {MARKERS.map((m) => (
          <g key={m.n}>
            <circle cx={m.x} cy={m.y} r="3.5" />
            <text x={m.x - 10} y={m.y + 4} textAnchor="end">
              {m.n}
            </text>
          </g>
        ))}
      </g>
      <path className="hole__shot" key={zone} d={SHOT[zone]} pathLength={1} />
      <circle className="hole__ball" cx={sx} cy={sy} r="4" />
      <g className="hole__pin">
        <path d="M204 96V54" />
        <path className="hole__flag" d="M205 55 224 62.5 205 70Z" />
        <circle cx="204" cy="96" r="2.6" />
      </g>
    </svg>
  );
}
