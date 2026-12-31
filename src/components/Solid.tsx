import type { Figure } from '../content/types';

/** Small labelled line drawings of 3D shapes. Hidden edges are dashed. The question text always says the same numbers. */
export function Solid({ figure }: { figure: Figure }) {
  const l = figure.labels;
  /** A label, drawn only when the question gives that measurement. */
  const label = (key: string, x: number, y: number, anchor: 'start' | 'middle' | 'end' = 'middle') =>
    l[key] === undefined ? null : (
      <text x={x} y={y} textAnchor={anchor} dominantBaseline="middle">
        {/* A bare number here would look like a length, so a base area is written out. */}
        {key === 'B' && l.B !== 'B' ? `B = ${l.B}` : l[key]}
      </text>
    );

  const drawings: Record<Figure['shape'], React.ReactNode> = {
    cube: (
      <>
        <path className="solid-fill" d="M55 48h70v70h-70z" />
        <path className="solid-hidden" d="M83 26v70h70M83 96l-28 22" />
        <path d="M55 48h70v70h-70zM55 48l28 -22h70l-28 22M153 26v70l-28 22" />
        {label('s', 90, 130)}
      </>
    ),
    box: (
      <>
        <path className="solid-fill" d="M35 58h100v58h-100z" />
        <path className="solid-hidden" d="M67 32v58h100M67 90l-32 26" />
        <path d="M35 58h100v58h-100zM35 58l32 -26h100l-32 26M167 32v58l-32 26" />
        {label('l', 85, 129)}
        {label('w', 157, 109, 'start')}
        {label('h', 29, 87, 'end')}
      </>
    ),
    sphere: (
      <>
        <circle className="solid-fill" cx="100" cy="70" r="54" />
        <path className="solid-hidden" d="M46 70a54 15 0 0 1 108 0" />
        <circle cx="100" cy="70" r="54" />
        <path d="M46 70a54 15 0 0 0 108 0" />
        {l.r !== undefined && <path className="solid-measure" d="M100 70h54" />}
        {l.d !== undefined && <path className="solid-measure" d="M46 70h108" />}
        <circle className="solid-dot" cx="100" cy="70" r="2.5" />
        {label('r', 127, 61)}
        {label('d', 100, 60)}
      </>
    ),
    cylinder: (
      <>
        <path className="solid-fill" d="M55 30v82a45 13 0 0 0 90 0v-82a45 13 0 0 1 -90 0z" />
        <path className="solid-hidden" d="M55 112a45 13 0 0 1 90 0" />
        <ellipse cx="100" cy="30" rx="45" ry="13" />
        <path d="M55 30v82a45 13 0 0 0 90 0v-82" />
        <path className="solid-measure" d="M100 30h45" />
        <circle className="solid-dot" cx="100" cy="30" r="2.5" />
        {label('r', 122, 9)}
        {label('h', 152, 72, 'start')}
      </>
    ),
    prism: (
      <>
        <path className="solid-fill" d="M25 116h80l-40 -66z" />
        <path className="solid-hidden" d="M25 116l65 -24h80M90 92l40 -66" />
        <path d="M25 116h80l-40 -66zM65 50l65 -24l40 66l-65 24" />
        {l.t !== undefined && <path className="solid-measure" d="M65 50v66" />}
        {label('b', 65, 129)}
        {label('t', 70, 92, 'start')}
        {label('B', 65, 99)}
        {label('h', 145, 113, 'start')}
      </>
    ),
    // A prism whose triangle has a right angle, with all three sides labelled.
    wedge: (
      <>
        <path className="solid-fill" d="M35 116h70l-70 -60z" />
        <path className="solid-hidden" d="M35 116l60 -24h70M95 92v-60" />
        <path d="M35 116h70l-70 -60zM35 56l60 -24l70 60l-60 24M35 106h10v10" />
        {label('a', 29, 88, 'end')}
        {label('b', 70, 129)}
        {label('c', 76, 79, 'start')}
        {label('h', 141, 113, 'start')}
      </>
    ),
    pyramid: (
      <>
        <path className="solid-fill" d="M35 100l95 26l35 -32z" />
        <path className="solid-hidden" d="M35 100l130 -6" />
        <path d="M110 14l-75 86l95 26l35 -32zM110 14l20 112" />
        {l.h !== undefined && <path className="solid-measure" d="M110 14v93" />}
        {l.t !== undefined && <path className="solid-measure" d="M165 94l-82.5 19" />}
        {l.s !== undefined && <path className="solid-measure" d="M110 14l-27.5 99" />}
        {label('h', 105, 72, 'end')}
        {label('s', 88, 74, 'end')}
        {label('b', 74, 125)}
        {label('t', 134, 91, 'start')}
        {label('B', 146, 123, 'start')}
      </>
    ),
  };

  return (
    <svg className="solid" viewBox="0 0 200 138" aria-hidden>
      {drawings[figure.shape]}
    </svg>
  );
}
