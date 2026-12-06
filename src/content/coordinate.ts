import { frac, show, type Rational } from '../lib/rational';
import { num } from '../lib/format';
import type { Rng } from '../lib/rng';
import type { L, Skill, Vars } from './types';

/** Coordinate geometry for Sevalaya 9th grade: midpoint, trisection points, distance, and the equation of a circle. */

const COORD: L = { en: 'Coordinate geometry', es: 'Geometría analítica', ta: 'ஆயத்தொலை வடிவியல்' };

const pt = (x: number, y: number) => `(${num(x)}, ${num(y)})`;
/** A number inside a sum, bracketed when negative: "(−3)". */
const p = (n: number) => (n < 0 ? `(${num(n)})` : `${n}`);
const n = (v: Vars, k: string) => Number(v[k]);
const R = (x: number, d = 1) => frac(x, d);

/** "(x − 3)²", "(y + 2)²", or "x²" when the center coordinate is 0. */
function square(letter: string, c: Rational): string {
  if (c.n === 0) return `${letter}²`;
  return `(${letter} ${c.n > 0 ? '−' : '+'} ${show(frac(Math.abs(c.n), c.d))})²`;
}
const circleEq = (h: Rational, k: Rational, r2: Rational) => `${square('x', h)} + ${square('y', k)} = ${show(r2)}`;

// Right triangles with whole-number sides, so distances come out whole.
const TRIPLES = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [9, 12, 15],
  [8, 15, 17],
  [12, 16, 20],
];
function legs(r: Rng): [number, number, number] {
  const [a, b, c] = r.pick(TRIPLES);
  const swap = r.int(0, 1) === 1;
  return [(swap ? b : a) * r.sign(), (swap ? a : b) * r.sign(), c];
}

/** A and B whose trisection points are whole numbers: B − A is a multiple of 3 in x and y. */
function thirds(r: Rng, lo = -9, hi = 9) {
  const x1 = r.int(lo, hi);
  const y1 = r.int(lo, hi);
  const a = r.nonzero(-4, 4);
  const b = r.int(-4, 4);
  const x2 = x1 + 3 * a;
  const y2 = y1 + 3 * b;
  const px = x1 + a, py = y1 + b, qx = x1 + 2 * a, qy = y1 + 2 * b;
  return {
    x2, y2, px, py, qx, qy,
    vars: {
      A: pt(x1, y1), B: pt(x2, y2),
      x1: num(x1), y1: num(y1), x2: num(x2), y2: num(y2), px1: p(x1), py1: p(y1),
      sa: num(a), sb: num(b), psa: p(a), psb: p(b),
      px: num(px), py: num(py), qx: num(qx), qy: num(qy),
      x1n: x1, y1n: y1, x2n: x2, y2n: y2, an: a, bn: b, pxn: px, pyn: py, qxn: qx, qyn: qy,
    } as Vars,
  };
}

export const coordinateSkills: Skill[] = [
  {
    id: 'midpoint',
    unit: COORD,
    title: { en: 'Midpoint of two points', es: 'Punto medio de dos puntos', ta: 'இரு புள்ளிகளின் நடுப்புள்ளி' },
    summary: {
      en: 'The point exactly halfway between A and B.',
      es: 'El punto que está justo a la mitad entre A y B.',
      ta: 'A-க்கும் B-க்கும் சரியாக நடுவில் உள்ள புள்ளி.',
    },
    prereqs: [],
    lesson: {
      body: {
        en: 'The midpoint is exactly halfway between two points. Add the two x-values and divide by 2. Then add the two y-values and divide by 2. Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2).',
        es: 'El punto medio está justo a la mitad entre dos puntos. Suma los dos valores de x y divide entre 2. Luego suma los dos valores de y y divide entre 2. Punto medio = ((x₁ + x₂)/2, (y₁ + y₂)/2).',
        ta: 'நடுப்புள்ளி இரண்டு புள்ளிகளுக்கும் சரியாக நடுவில் இருக்கும். இரண்டு x-களையும் கூட்டி 2-ஆல் வகுங்கள். பிறகு இரண்டு y-களையும் கூட்டி 2-ஆல் வகுங்கள். நடுப்புள்ளி = ((x₁ + x₂)/2, (y₁ + y₂)/2).',
      },
      example: {
        en: 'A(2, 3) and B(8, −1)\nx: (2 + 8) / 2 = 5\ny: (3 + (−1)) / 2 = 1\nMidpoint: (5, 1)',
        es: 'A(2, 3) y B(8, −1)\nx: (2 + 8) / 2 = 5\ny: (3 + (−1)) / 2 = 1\nPunto medio: (5, 1)',
        ta: 'A(2, 3), B(8, −1)\nx: (2 + 8) / 2 = 5\ny: (3 + (−1)) / 2 = 1\nநடுப்புள்ளி: (5, 1)',
      },
    },
    teacherNotes: [
      'Common mistake: subtracting instead of adding ((x₂ − x₁)/2).',
      'Common mistake: adding but forgetting to divide by 2.',
      'Students enter the x and y in separate boxes. Halves can be typed as 5/2 or 2.5.',
      'Finding a missing endpoint (B = 2M − A) is the hardest version; ask them to sketch it.',
    ],
    templates: [
      {
        id: 'midpoint-basic',
        fields: ['x', 'y'],
        gen(r) {
          const x1 = r.int(-9, 9);
          const y1 = r.int(-9, 9);
          const x2 = x1 + 2 * r.nonzero(-6, 6);
          const y2 = y1 + 2 * r.int(-6, 6);
          const mx = (x1 + x2) / 2;
          const my = (y1 + y2) / 2;
          return {
            vars: { A: pt(x1, y1), B: pt(x2, y2), sx: `${num(x1)} + ${p(x2)}`, sy: `${num(y1)} + ${p(y2)}`, mx: num(mx), my: num(my), x1, y1, x2, y2 },
            answer: [R(mx), R(my)],
          };
        },
        prompt: {
          en: 'Find the midpoint of A{A} and B{B}.',
          es: 'Halla el punto medio de A{A} y B{B}.',
          ta: 'A{A}, B{B} இவற்றின் நடுப்புள்ளியைக் கண்டுபிடியுங்கள்.',
        },
        hint: {
          en: 'Add the two x-values and divide by 2. Do the same with the two y-values.',
          es: 'Suma los dos valores de x y divide entre 2. Haz lo mismo con los dos valores de y.',
          ta: 'இரண்டு x-களையும் கூட்டி 2-ஆல் வகுங்கள். இரண்டு y-களுக்கும் அதேபோல் செய்யுங்கள்.',
        },
        solution: { en: 'x = ({sx}) / 2 = {mx}\ny = ({sy}) / 2 = {my}\nMidpoint: ({mx}, {my})' },
        mistakes: (v, a) => [
          [R(n(v, 'x2') - n(v, 'x1'), 2), R(n(v, 'y2') - n(v, 'y1'), 2)],
          [R(n(v, 'x1') + n(v, 'x2')), R(n(v, 'y1') + n(v, 'y2'))],
          [a[1], a[0]],
        ],
      },
      {
        id: 'midpoint-half',
        fields: ['x', 'y'],
        gen(r) {
          const x1 = r.int(-9, 9);
          const y1 = r.int(-9, 9);
          const x2 = x1 + 2 * r.nonzero(-5, 5) + 1;
          const y2 = y1 + r.nonzero(-9, 9);
          const mx = frac(x1 + x2, 2);
          const my = frac(y1 + y2, 2);
          return {
            vars: { A: pt(x1, y1), B: pt(x2, y2), sx: `${num(x1)} + ${p(x2)}`, sy: `${num(y1)} + ${p(y2)}`, mx: show(mx), my: show(my), x1, y1, x2, y2 },
            answer: [mx, my],
          };
        },
        prompt: {
          en: 'Find the midpoint of A{A} and B{B}.\nEnter your answer as a fraction or decimal, like 5/2 or 2.5.',
          es: 'Halla el punto medio de A{A} y B{B}.\nEscribe tu respuesta como fracción o decimal, por ejemplo 5/2 o 2.5.',
          ta: 'A{A}, B{B} இவற்றின் நடுப்புள்ளியைக் கண்டுபிடியுங்கள்.\nவிடையைப் பின்னமாகவோ (5/2) தசம எண்ணாகவோ (2.5) எழுதுங்கள்.',
        },
        hint: {
          en: 'Add the two x-values and divide by 2. If the sum is odd, enter it as a fraction or decimal, like 7/2 or 3.5.',
          es: 'Suma los dos valores de x y divide entre 2. Si la suma es impar, escríbela como fracción o decimal, por ejemplo 7/2 o 3.5.',
          ta: 'இரண்டு x-களையும் கூட்டி 2-ஆல் வகுங்கள். கூட்டல் ஒற்றைப்படை என்றால், விடையைப் பின்னமாகவோ (7/2) தசம எண்ணாகவோ (3.5) எழுதுங்கள்.',
        },
        solution: { en: 'x = ({sx}) / 2 = {mx}\ny = ({sy}) / 2 = {my}\nMidpoint: ({mx}, {my})' },
        mistakes: (v, a) => [
          [R(n(v, 'x2') - n(v, 'x1'), 2), R(n(v, 'y2') - n(v, 'y1'), 2)],
          [R(n(v, 'x1') + n(v, 'x2')), R(n(v, 'y1') + n(v, 'y2'))],
          [a[1], a[0]],
        ],
      },
      {
        id: 'midpoint-endpoint',
        fields: ['x', 'y'],
        gen(r) {
          const ax = r.int(-8, 8);
          const ay = r.int(-8, 8);
          const mx = ax + r.nonzero(-6, 6);
          const my = ay + r.int(-6, 6);
          const bx = 2 * mx - ax;
          const by = 2 * my - ay;
          return {
            vars: { A: pt(ax, ay), M: pt(mx, my), mx: num(mx), my: num(my), pax: p(ax), pay: p(ay), bx: num(bx), by: num(by), ax, ay, mxn: mx, myn: my },
            answer: [R(bx), R(by)],
          };
        },
        prompt: {
          en: 'M{M} is the midpoint of A{A} and B. Find B.',
          es: 'M{M} es el punto medio de A{A} y B. Halla B.',
          ta: 'A{A}, B இவற்றின் நடுப்புள்ளி M{M}. B-ஐக் கண்டுபிடியுங்கள்.',
        },
        hint: {
          en: 'M is halfway, so B is as far past M as A is before it. For x: 2 × {mx} − {pax}. Do the same for y.',
          es: 'M está a la mitad, así que B está tan lejos después de M como A está antes. Para x: 2 × {mx} − {pax}. Haz lo mismo para y.',
          ta: 'M நடுவில் இருக்கிறது. அதனால் A-இலிருந்து M எவ்வளவு தூரமோ, M-இலிருந்து B-யும் அவ்வளவு தூரம். x-க்கு: 2 × {mx} − {pax}. y-க்கும் அதேபோல்.',
        },
        solution: { en: 'x = 2 × {mx} − {pax} = {bx}\ny = 2 × {my} − {pay} = {by}\nB = ({bx}, {by})' },
        mistakes: (v) => [
          [R(n(v, 'ax') + n(v, 'mxn'), 2), R(n(v, 'ay') + n(v, 'myn'), 2)],
          [R(n(v, 'mxn') - n(v, 'ax')), R(n(v, 'myn') - n(v, 'ay'))],
          [R(2 * n(v, 'mxn') + n(v, 'ax')), R(2 * n(v, 'myn') + n(v, 'ay'))],
        ],
      },
    ],
  },
  {
    id: 'trisection',
    unit: COORD,
    title: { en: 'Trisection points of a line', es: 'Puntos de trisección de un segmento', ta: 'முப்பிரிப்புப் புள்ளிகள்' },
    summary: {
      en: 'The two points that cut the line from A to B into 3 equal parts.',
      es: 'Los dos puntos que cortan la línea de A a B en 3 partes iguales.',
      ta: 'A-இலிருந்து B வரை உள்ள கோட்டை 3 சம பாகங்களாக வெட்டும் இரண்டு புள்ளிகள்.',
    },
    prereqs: [],
    lesson: {
      body: {
        en: 'Two trisection points cut the line from A to B into 3 equal parts. Think of walking from A to B in 3 equal steps. One step in x is (x₂ − x₁)/3. One step in y is (y₂ − y₁)/3. P, the point nearer A, is 1 step from A. Q, the point nearer B, is 2 steps from A. As a formula: P = ((2x₁ + x₂)/3, (2y₁ + y₂)/3) and Q = ((x₁ + 2x₂)/3, (y₁ + 2y₂)/3).',
        es: 'Dos puntos de trisección cortan la línea de A a B en 3 partes iguales. Imagina que caminas de A a B en 3 pasos iguales. Un paso en x es (x₂ − x₁)/3. Un paso en y es (y₂ − y₁)/3. P, el punto más cerca de A, está a 1 paso de A. Q, el punto más cerca de B, está a 2 pasos de A. Con fórmula: P = ((2x₁ + x₂)/3, (2y₁ + y₂)/3) y Q = ((x₁ + 2x₂)/3, (y₁ + 2y₂)/3).',
        ta: 'இரண்டு முப்பிரிப்புப் புள்ளிகள் A-இலிருந்து B வரை உள்ள கோட்டை 3 சம பாகங்களாக வெட்டுகின்றன. A-இலிருந்து B-க்கு 3 சம அடிகளில் நடப்பதாக நினையுங்கள். x-இல் ஒரு அடி = (x₂ − x₁)/3. y-இல் ஒரு அடி = (y₂ − y₁)/3. A-க்கு அருகில் உள்ள புள்ளி P, A-இலிருந்து 1 அடி. B-க்கு அருகில் உள்ள புள்ளி Q, A-இலிருந்து 2 அடி. சூத்திரமாக: P = ((2x₁ + x₂)/3, (2y₁ + y₂)/3), Q = ((x₁ + 2x₂)/3, (y₁ + 2y₂)/3).',
      },
      example: {
        en: 'A(1, 2) and B(10, −4)\nOne step in x: (10 − 1) / 3 = 3\nOne step in y: (−4 − 2) / 3 = −2\nP = (1 + 3, 2 + (−2)) = (4, 0)\nQ = (4 + 3, 0 + (−2)) = (7, −2)',
        es: 'A(1, 2) y B(10, −4)\nUn paso en x: (10 − 1) / 3 = 3\nUn paso en y: (−4 − 2) / 3 = −2\nP = (1 + 3, 2 + (−2)) = (4, 0)\nQ = (4 + 3, 0 + (−2)) = (7, −2)',
        ta: 'A(1, 2), B(10, −4)\nx-இல் ஒரு அடி: (10 − 1) / 3 = 3\ny-இல் ஒரு அடி: (−4 − 2) / 3 = −2\nP = (1 + 3, 2 + (−2)) = (4, 0)\nQ = (4 + 3, 0 + (−2)) = (7, −2)',
      },
    },
    teacherNotes: [
      'Common mistake: finding the midpoint (dividing by 2) instead of dividing by 3.',
      'Common mistake: giving the point nearer B when asked for the point nearer A. A quick sketch helps.',
      'The "step" method (one third of the change, added to A) is the section formula with ratios 1:2 and 2:1.',
      'When the change is not a multiple of 3 the answer is a fraction; 7/3 or 2.33 are both accepted.',
    ],
    templates: [
      {
        id: 'trisection-basic',
        fields: ['x', 'y'],
        gen(r) {
          const t = thirds(r);
          return { vars: t.vars, answer: [R(t.px), R(t.py)] };
        },
        prompt: {
          en: 'A{A} and B{B}. Find the trisection point nearer A.',
          es: 'A{A} y B{B}. Halla el punto de trisección más cerca de A.',
          ta: 'A{A}, B{B}. A-க்கு அருகில் உள்ள முப்பிரிப்புப் புள்ளியைக் கண்டுபிடியுங்கள்.',
        },
        hint: {
          en: 'Split the way from A to B into 3 equal steps. One step in x is ({x2} − {px1}) / 3. The point nearer A is one step from A. Do the same for y.',
          es: 'Divide el camino de A a B en 3 pasos iguales. Un paso en x es ({x2} − {px1}) / 3. El punto más cerca de A está a un paso de A. Haz lo mismo con y.',
          ta: 'A-இலிருந்து B வரை உள்ள வழியை 3 சம அடிகளாகப் பிரியுங்கள். x-இல் ஒரு அடி = ({x2} − {px1}) / 3. A-க்கு அருகில் உள்ள புள்ளி A-இலிருந்து ஒரு அடி. y-க்கும் அதேபோல்.',
        },
        solution: { en: 'x: ({x2} − {px1}) / 3 = {sa}\ny: ({y2} − {py1}) / 3 = {sb}\nP = ({x1} + {psa}, {y1} + {psb}) = ({px}, {py})' },
        mistakes: (v) => [
          [R(n(v, 'x1n') + n(v, 'x2n'), 2), R(n(v, 'y1n') + n(v, 'y2n'), 2)],
          [R(n(v, 'qxn')), R(n(v, 'qyn'))],
          [R(n(v, 'an')), R(n(v, 'bn'))],
        ],
      },
      {
        id: 'trisection-near-b',
        fields: ['x', 'y'],
        gen(r) {
          const t = thirds(r);
          return { vars: t.vars, answer: [R(t.qx), R(t.qy)] };
        },
        prompt: {
          en: 'A{A} and B{B}. Find the trisection point nearer B.',
          es: 'A{A} y B{B}. Halla el punto de trisección más cerca de B.',
          ta: 'A{A}, B{B}. B-க்கு அருகில் உள்ள முப்பிரிப்புப் புள்ளியைக் கண்டுபிடியுங்கள்.',
        },
        hint: {
          en: 'One step in x is ({x2} − {px1}) / 3. The point nearer B is two steps from A. Do the same for y.',
          es: 'Un paso en x es ({x2} − {px1}) / 3. El punto más cerca de B está a dos pasos de A. Haz lo mismo con y.',
          ta: 'x-இல் ஒரு அடி = ({x2} − {px1}) / 3. B-க்கு அருகில் உள்ள புள்ளி A-இலிருந்து இரண்டு அடி. y-க்கும் அதேபோல்.',
        },
        solution: { en: 'x: ({x2} − {px1}) / 3 = {sa}\ny: ({y2} − {py1}) / 3 = {sb}\nQ = ({x1} + 2 × {psa}, {y1} + 2 × {psb}) = ({qx}, {qy})' },
        mistakes: (v) => [
          [R(n(v, 'x1n') + n(v, 'x2n'), 2), R(n(v, 'y1n') + n(v, 'y2n'), 2)],
          [R(n(v, 'pxn')), R(n(v, 'pyn'))],
          [R(2 * n(v, 'an')), R(2 * n(v, 'bn'))],
        ],
      },
      {
        id: 'trisection-road',
        fields: ['x', 'y'],
        gen(r) {
          const t = thirds(r, 0, 9);
          return { vars: t.vars, answer: [R(t.px), R(t.py)] };
        },
        prompt: {
          en: 'On a village map, a straight road goes from the bus stand at {A} to the school at {B}. Two street lights cut the road into 3 equal parts. Where is the light nearer the bus stand?',
          es: 'En el mapa de un pueblo, un camino recto va de la parada de autobús en {A} a la escuela en {B}. Dos faroles cortan el camino en 3 partes iguales. ¿Dónde está el farol más cerca de la parada?',
          ta: 'ஒரு கிராம வரைபடத்தில், பேருந்து நிலையம் {A}-இலிருந்து பள்ளி {B} வரை ஒரு நேரான சாலை போகிறது. இரண்டு தெரு விளக்குகள் சாலையை 3 சம பாகங்களாகப் பிரிக்கின்றன. பேருந்து நிலையத்துக்கு அருகில் உள்ள விளக்கு எங்கே?',
        },
        hint: {
          en: 'The lights are the trisection points. The one nearer the bus stand is one step from {A}, where one step in x is ({x2} − {px1}) / 3.',
          es: 'Los faroles son los puntos de trisección. El más cerca de la parada está a un paso de {A}; un paso en x es ({x2} − {px1}) / 3.',
          ta: 'விளக்குகள் தான் முப்பிரிப்புப் புள்ளிகள். பேருந்து நிலையத்துக்கு அருகில் உள்ளது {A}-இலிருந்து ஒரு அடி. x-இல் ஒரு அடி = ({x2} − {px1}) / 3.',
        },
        solution: { en: 'x: ({x2} − {px1}) / 3 = {sa}\ny: ({y2} − {py1}) / 3 = {sb}\nLight = ({x1} + {psa}, {y1} + {psb}) = ({px}, {py})' },
      },
      {
        id: 'trisection-both',
        fields: ['P x', 'P y', 'Q x', 'Q y'],
        display: (a) => `P(${show(a[0])}, ${show(a[1])}), Q(${show(a[2])}, ${show(a[3])})`,
        gen(r) {
          const t = thirds(r);
          return { vars: t.vars, answer: [R(t.px), R(t.py), R(t.qx), R(t.qy)] };
        },
        prompt: {
          en: 'Find both trisection points of the line from A{A} to B{B}. P is nearer A and Q is nearer B.',
          es: 'Halla los dos puntos de trisección de la línea de A{A} a B{B}. P está más cerca de A y Q más cerca de B.',
          ta: 'A{A}-இலிருந்து B{B} வரை உள்ள கோட்டின் இரண்டு முப்பிரிப்புப் புள்ளிகளையும் கண்டுபிடியுங்கள். P, A-க்கு அருகில்; Q, B-க்கு அருகில்.',
        },
        hint: {
          en: 'Find one step: ({x2} − {px1}) / 3 in x and ({y2} − {py1}) / 3 in y. P is one step from A. Q is one more step from P.',
          es: 'Halla un paso: ({x2} − {px1}) / 3 en x y ({y2} − {py1}) / 3 en y. P está a un paso de A. Q está un paso más allá de P.',
          ta: 'ஒரு அடியைக் கண்டுபிடியுங்கள்: x-இல் ({x2} − {px1}) / 3, y-இல் ({y2} − {py1}) / 3. P, A-இலிருந்து ஒரு அடி. Q, P-இலிருந்து இன்னும் ஒரு அடி.',
        },
        solution: { en: 'x: ({x2} − {px1}) / 3 = {sa}\ny: ({y2} − {py1}) / 3 = {sb}\nP = ({x1} + {psa}, {y1} + {psb}) = ({px}, {py})\nQ = ({px} + {psa}, {py} + {psb}) = ({qx}, {qy})' },
        mistakes: (v) => [
          [R(n(v, 'qxn')), R(n(v, 'qyn')), R(n(v, 'pxn')), R(n(v, 'pyn'))],
          [R(n(v, 'an')), R(n(v, 'bn')), R(2 * n(v, 'an')), R(2 * n(v, 'bn'))],
        ],
      },
      {
        id: 'trisection-fraction',
        fields: ['x', 'y'],
        gen(r) {
          const x1 = r.int(-8, 8);
          const y1 = r.int(-8, 8);
          const x2 = x1 + 3 * r.int(-3, 3) + r.pick([1, 2]) * r.sign();
          const y2 = y1 + r.nonzero(-9, 9);
          const px = frac(2 * x1 + x2, 3);
          const py = frac(2 * y1 + y2, 3);
          return {
            vars: { A: pt(x1, y1), B: pt(x2, y2), x1: num(x1), y1: num(y1), px2: p(x2), py2: p(y2), sx: 2 * x1 + x2, sy: 2 * y1 + y2, px: show(px), py: show(py), x1n: x1, y1n: y1, x2n: x2, y2n: y2 },
            answer: [px, py],
          };
        },
        prompt: {
          en: 'A{A} and B{B}. Find the trisection point nearer A.\nEnter your answer as a fraction or decimal, like 7/3 or 2.33.',
          es: 'A{A} y B{B}. Halla el punto de trisección más cerca de A.\nEscribe tu respuesta como fracción o decimal, por ejemplo 7/3 o 2.33.',
          ta: 'A{A}, B{B}. A-க்கு அருகில் உள்ள முப்பிரிப்புப் புள்ளியைக் கண்டுபிடியுங்கள்.\nவிடையைப் பின்னமாகவோ (7/3) தசம எண்ணாகவோ (2.33) எழுதுங்கள்.',
        },
        hint: {
          en: 'Use the formula: x = (2 × {x1} + {px2}) / 3. Do the same for y. The answer can be a fraction.',
          es: 'Usa la fórmula: x = (2 × {x1} + {px2}) / 3. Haz lo mismo con y. La respuesta puede ser una fracción.',
          ta: 'சூத்திரம்: x = (2 × {x1} + {px2}) / 3. y-க்கும் அதேபோல். விடை பின்னமாக இருக்கலாம்.',
        },
        solution: { en: 'x = (2 × {x1} + {px2}) / 3 = {sx}/3 = {px}\ny = (2 × {y1} + {py2}) / 3 = {sy}/3 = {py}\nP = ({px}, {py})' },
        mistakes: (v) => [
          [R(n(v, 'x1n') + n(v, 'x2n'), 2), R(n(v, 'y1n') + n(v, 'y2n'), 2)],
          [R(n(v, 'x1n') + 2 * n(v, 'x2n'), 3), R(n(v, 'y1n') + 2 * n(v, 'y2n'), 3)],
          [R(n(v, 'x1n') + n(v, 'x2n'), 3), R(n(v, 'y1n') + n(v, 'y2n'), 3)],
        ],
      },
      {
        id: 'trisection-endpoint',
        fields: ['x', 'y'],
        gen(r) {
          const t = thirds(r, -6, 6);
          return { vars: { ...t.vars, P: pt(t.px, t.py) }, answer: [R(t.x2), R(t.y2)] };
        },
        prompt: {
          en: 'P{P} is the trisection point of AB nearer A, and A is {A}. Find B.',
          es: 'P{P} es el punto de trisección de AB más cerca de A, y A es {A}. Halla B.',
          ta: 'AB-யின் முப்பிரிப்புப் புள்ளி P{P}, A-க்கு அருகில் உள்ளது. A = {A}. B-ஐக் கண்டுபிடியுங்கள்.',
        },
        hint: {
          en: 'From A to P is one step: {px} − {px1} = {sa} in x. B is 3 steps from A. Do the same for y.',
          es: 'De A a P hay un paso: {px} − {px1} = {sa} en x. B está a 3 pasos de A. Haz lo mismo con y.',
          ta: 'A-இலிருந்து P வரை ஒரு அடி: x-இல் {px} − {px1} = {sa}. B, A-இலிருந்து 3 அடி. y-க்கும் அதேபோல்.',
        },
        solution: { en: 'x: {x1} + 3 × {psa} = {x2}\ny: {y1} + 3 × {psb} = {y2}\nB = ({x2}, {y2})' },
        mistakes: (v) => [
          [R(2 * n(v, 'pxn') - n(v, 'x1n')), R(2 * n(v, 'pyn') - n(v, 'y1n'))],
          [R(n(v, 'qxn')), R(n(v, 'qyn'))],
          [R(3 * n(v, 'pxn')), R(3 * n(v, 'pyn'))],
        ],
      },
    ],
  },
  {
    id: 'distance',
    unit: COORD,
    title: { en: 'Distance between two points', es: 'Distancia entre dos puntos', ta: 'இரு புள்ளிகளுக்கு இடையே உள்ள தொலைவு' },
    summary: {
      en: 'How far apart A and B are, using Pythagoras.',
      es: 'Qué tan lejos están A y B, usando Pitágoras.',
      ta: 'A-க்கும் B-க்கும் எவ்வளவு தூரம் (பிதாகரஸ் மூலம்).',
    },
    prereqs: [],
    lesson: {
      body: {
        en: 'First find how far apart the points are across (the change in x) and up or down (the change in y). These are the two short sides of a right triangle, and the distance is the long side. By Pythagoras: d = √((x₂ − x₁)² + (y₂ − y₁)²).',
        es: 'Primero halla qué tan lejos están los puntos de lado (el cambio en x) y hacia arriba o abajo (el cambio en y). Son los dos lados cortos de un triángulo rectángulo, y la distancia es el lado largo. Por Pitágoras: d = √((x₂ − x₁)² + (y₂ − y₁)²).',
        ta: 'முதலில் இரண்டு புள்ளிகளும் பக்கவாட்டில் (x-இல்) எவ்வளவு தள்ளி, மேலே/கீழே (y-இல்) எவ்வளவு தள்ளி என்று பாருங்கள். இவை ஒரு செங்கோண முக்கோணத்தின் இரண்டு சிறிய பக்கங்கள். தொலைவு தான் நீளமான பக்கம். பிதாகரஸ் படி: d = √((x₂ − x₁)² + (y₂ − y₁)²).',
      },
      example: {
        en: 'A(1, 2) and B(4, 6)\nAcross: 4 − 1 = 3\nUp: 6 − 2 = 4\nd = √(3² + 4²) = √25 = 5',
        es: 'A(1, 2) y B(4, 6)\nDe lado: 4 − 1 = 3\nHacia arriba: 6 − 2 = 4\nd = √(3² + 4²) = √25 = 5',
        ta: 'A(1, 2), B(4, 6)\nபக்கவாட்டில்: 4 − 1 = 3\nமேலே: 6 − 2 = 4\nd = √(3² + 4²) = √25 = 5',
      },
    },
    teacherNotes: [
      'Common mistake: adding the changes (3 + 4 = 7) instead of squaring them.',
      'Common mistake: forgetting the square root at the end (answering 25 instead of 5).',
      'A negative change is fine: (−3)² = 9. Remind them to square before adding.',
      'The "√□" questions check the sum of squares when the distance is not a whole number.',
    ],
    templates: [
      {
        id: 'distance-origin',
        fields: ['d'],
        gen(r) {
          const [a, b, c] = legs(r);
          return { vars: { P: pt(a, b), pa: p(a), pb: p(b), sum: c * c, d: c, a, b }, answer: R(c) };
        },
        prompt: {
          en: 'How far is P{P} from the origin O(0, 0)?',
          es: '¿Qué tan lejos está P{P} del origen O(0, 0)?',
          ta: 'P{P} என்ற புள்ளி, ஆதிப்புள்ளி O(0, 0)-இலிருந்து எவ்வளவு தொலைவு?',
        },
        hint: {
          en: 'The changes are just the coordinates. d = √({pa}² + {pb}²).',
          es: 'Los cambios son las coordenadas mismas. d = √({pa}² + {pb}²).',
          ta: 'இங்கே மாற்றங்கள் புள்ளியின் எண்களே. d = √({pa}² + {pb}²).',
        },
        solution: { en: 'd = √({pa}² + {pb}²)\nd = √{sum} = {d}' },
        mistakes: (v, a) => [[R(Math.abs(n(v, 'a')) + Math.abs(n(v, 'b')))], [R(a[0].n * a[0].n)], [R(Math.abs(Math.abs(n(v, 'a')) - Math.abs(n(v, 'b'))))]],
      },
      {
        id: 'distance-triple',
        fields: ['d'],
        gen(r) {
          const [dx, dy, c] = legs(r);
          const x1 = r.int(-8, 8);
          const y1 = r.int(-8, 8);
          const x2 = x1 + dx;
          const y2 = y1 + dy;
          return {
            vars: {
              A: pt(x1, y1),
              B: pt(x2, y2),
              across: `${num(x2)} − ${p(x1)} = ${num(dx)}`,
              updown: `${num(y2)} − ${p(y1)} = ${num(dy)}`,
              pdx: p(dx),
              pdy: p(dy),
              sum: c * c,
              d: c,
              dx,
              dy,
            },
            answer: R(c),
          };
        },
        prompt: {
          en: 'Find the distance between A{A} and B{B}.',
          es: 'Halla la distancia entre A{A} y B{B}.',
          ta: 'A{A}, B{B} இவற்றுக்கு இடையே உள்ள தொலைவைக் கண்டுபிடியுங்கள்.',
        },
        hint: {
          en: 'Find the change in x and the change in y. Square each, add them, then take the square root.',
          es: 'Halla el cambio en x y el cambio en y. Eleva cada uno al cuadrado, súmalos y saca la raíz cuadrada.',
          ta: 'x-இல் எவ்வளவு மாற்றம், y-இல் எவ்வளவு மாற்றம் என்று பாருங்கள். ஒவ்வொன்றையும் வர்க்கம் செய்து, கூட்டி, வர்க்கமூலம் எடுங்கள்.',
        },
        solution: { en: 'Change in x: {across}\nChange in y: {updown}\nd = √({pdx}² + {pdy}²) = √{sum} = {d}' },
        mistakes: (v, a) => [[R(Math.abs(n(v, 'dx')) + Math.abs(n(v, 'dy')))], [R(a[0].n * a[0].n)], [R(Math.abs(Math.abs(n(v, 'dx')) - Math.abs(n(v, 'dy'))))]],
      },
      {
        id: 'distance-squared',
        fields: ['d²'],
        gen(r) {
          let dx = 0;
          let dy = 0;
          let sum = 0;
          do {
            dx = r.nonzero(-7, 7);
            dy = r.nonzero(-7, 7);
            sum = dx * dx + dy * dy;
          } while (Number.isInteger(Math.sqrt(sum)));
          const x1 = r.int(-8, 8);
          const y1 = r.int(-8, 8);
          return {
            vars: { A: pt(x1, y1), B: pt(x1 + dx, y1 + dy), pdx: p(dx), pdy: p(dy), dx2: dx * dx, dy2: dy * dy, sum, dx, dy },
            answer: R(sum),
          };
        },
        prompt: {
          en: 'The distance between A{A} and B{B} is √□.\nWhat number goes under the square root?',
          es: 'La distancia entre A{A} y B{B} es √□.\n¿Qué número va dentro de la raíz?',
          ta: 'A{A}, B{B} இவற்றுக்கு இடையே உள்ள தொலைவு √□.\n√ குறிக்குள் என்ன எண் வரும்?',
        },
        hint: {
          en: 'Find the change in x and the change in y, square each, and add. Don’t take the square root: that number is the answer.',
          es: 'Halla el cambio en x y en y, eleva cada uno al cuadrado y súmalos. No saques la raíz: ese número es la respuesta.',
          ta: 'x மாற்றம், y மாற்றம் இரண்டையும் வர்க்கம் செய்து கூட்டுங்கள். வர்க்கமூலம் எடுக்க வேண்டாம்: அந்த எண்ணே விடை.',
        },
        solution: { en: 'd² = {pdx}² + {pdy}²\nd² = {dx2} + {dy2} = {sum}\nd = √{sum}' },
        mistakes: (v) => {
          const dx = Math.abs(n(v, 'dx'));
          const dy = Math.abs(n(v, 'dy'));
          return [[R((dx + dy) ** 2)], [R(dx + dy)], [R(Math.abs(dx * dx - dy * dy) || 2 * dx)]];
        },
      },
    ],
  },
  {
    id: 'circle',
    unit: COORD,
    title: { en: 'Equation of a circle', es: 'Ecuación de una circunferencia', ta: 'வட்டத்தின் சமன்பாடு' },
    summary: {
      en: 'Write the equation from the center and radius.',
      es: 'Escribe la ecuación a partir del centro y el radio.',
      ta: 'மையம், ஆரம் தெரிந்தால் சமன்பாட்டை எழுதுவது.',
    },
    prereqs: [],
    lesson: {
      body: {
        en: 'A circle is all the points that are the same distance (the radius r) from its center (h, k). Its equation is (x − h)² + (y − k)² = r². Watch the signs: the center (3, −2) gives (x − 3)² + (y + 2)², because y − (−2) = y + 2. Remember to square the radius.',
        es: 'Una circunferencia son todos los puntos a la misma distancia (el radio r) de su centro (h, k). Su ecuación es (x − h)² + (y − k)² = r². Cuidado con los signos: el centro (3, −2) da (x − 3)² + (y + 2)², porque y − (−2) = y + 2. Recuerda elevar el radio al cuadrado.',
        ta: 'வட்டம் என்பது மையம் (h, k)-இலிருந்து ஒரே தொலைவில் (ஆரம் r) உள்ள எல்லாப் புள்ளிகளும். அதன் சமன்பாடு (x − h)² + (y − k)² = r². குறிகளைக் கவனியுங்கள்: மையம் (3, −2) என்றால் (x − 3)² + (y + 2)², ஏனென்றால் y − (−2) = y + 2. ஆரத்தை வர்க்கம் செய்ய மறக்காதீர்கள்.',
      },
      example: {
        en: 'Center (3, −2), radius 5\n(x − 3)² + (y − (−2))² = 5²\n(x − 3)² + (y + 2)² = 25',
        es: 'Centro (3, −2), radio 5\n(x − 3)² + (y − (−2))² = 5²\n(x − 3)² + (y + 2)² = 25',
        ta: 'மையம் (3, −2), ஆரம் 5\n(x − 3)² + (y − (−2))² = 5²\n(x − 3)² + (y + 2)² = 25',
      },
    },
    teacherNotes: [
      'Common mistake: sign flips. Center (3, −2) is (x − 3)² + (y + 2)², not (x + 3)² + (y − 2)².',
      'Common mistake: writing r instead of r² on the right side.',
      'In "enter h, k and r²", h and k are the center itself (they type −2, not +2), which targets the sign mistake directly.',
      'The last question type joins this to distance: the radius is the distance from the center to a point on the circle.',
    ],
    templates: [
      {
        id: 'circle-origin',
        fields: ['r²'],
        gen(r) {
          const rad = r.int(2, 12);
          return { vars: { r: rad, r2: rad * rad }, answer: R(rad * rad) };
        },
        prompt: {
          en: 'A circle has center O(0, 0) and radius {r}.\nIts equation is x² + y² = □. What number goes in the box?',
          es: 'Una circunferencia tiene centro O(0, 0) y radio {r}.\nSu ecuación es x² + y² = □. ¿Qué número va en la casilla?',
          ta: 'ஒரு வட்டத்தின் மையம் O(0, 0), ஆரம் {r}.\nஅதன் சமன்பாடு x² + y² = □. கட்டத்தில் என்ன எண் வரும்?',
        },
        hint: {
          en: 'The right side is the radius squared: {r} × {r}.',
          es: 'El lado derecho es el radio al cuadrado: {r} × {r}.',
          ta: 'வலது பக்கம் ஆரத்தின் வர்க்கம்: {r} × {r}.',
        },
        solution: { en: 'x² + y² = {r}²\nx² + y² = {r2}' },
        mistakes: (v) => [[R(n(v, 'r'))], [R(2 * n(v, 'r'))], [R(n(v, 'r2') + n(v, 'r'))]],
      },
      {
        id: 'circle-equation',
        fields: ['h', 'k', 'r²'],
        display: ([h, k, r2]) => circleEq(h, k, r2),
        gen(r) {
          let h = 0;
          let k = 0;
          while (h === 0 && k === 0) {
            h = r.int(-8, 8);
            k = r.int(-8, 8);
          }
          const rad = r.int(2, 10);
          return {
            vars: { C: pt(h, k), h: num(h), k: num(k), r: rad, r2: rad * rad, eq: circleEq(R(h), R(k), R(rad * rad)) },
            answer: [R(h), R(k), R(rad * rad)],
          };
        },
        prompt: {
          en: 'A circle has center {C} and radius {r}.\nWrite its equation as\n(x − h)² + (y − k)² = r²\nEnter h, k and r².',
          es: 'Una circunferencia tiene centro {C} y radio {r}.\nEscribe su ecuación como\n(x − h)² + (y − k)² = r²\nEscribe h, k y r².',
          ta: 'ஒரு வட்டத்தின் மையம் {C}, ஆரம் {r}.\nஅதன் சமன்பாட்டை இப்படி எழுதுங்கள்:\n(x − h)² + (y − k)² = r²\nh, k, r² என்ன?',
        },
        hint: {
          en: 'h and k are just the center: h = {h}, k = {k}. Then square the radius.',
          es: 'h y k son el centro: h = {h}, k = {k}. Luego eleva el radio al cuadrado.',
          ta: 'h, k என்பது மையமே: h = {h}, k = {k}. பிறகு ஆரத்தை வர்க்கம் செய்யுங்கள்.',
        },
        solution: { en: 'h = {h}, k = {k}, r² = {r}² = {r2}\n{eq}' },
        mistakes: (_v, [h, k, r2]) => [
          [frac(-h.n, h.d), frac(-k.n, k.d), r2],
          [h, k, R(Math.round(Math.sqrt(r2.n)))],
          [frac(-h.n, h.d), frac(-k.n, k.d), R(Math.round(Math.sqrt(r2.n)))],
        ],
      },
      {
        id: 'circle-read',
        fields: ['h', 'k', 'r'],
        display: ([h, k, rad]) => `(${show(h)}, ${show(k)}), r = ${show(rad)}`,
        gen(r) {
          const h = r.nonzero(-8, 8);
          const k = r.nonzero(-8, 8);
          const rad = r.int(2, 9);
          return {
            vars: { eq: circleEq(R(h), R(k), R(rad * rad)), h: num(h), k: num(k), r: rad, r2: rad * rad },
            answer: [R(h), R(k), R(rad)],
          };
        },
        prompt: {
          en: 'A circle has the equation\n{eq}\nFind its center (h, k) and radius r.',
          es: 'Una circunferencia tiene la ecuación\n{eq}\nHalla su centro (h, k) y su radio r.',
          ta: 'ஒரு வட்டத்தின் சமன்பாடு\n{eq}\nஅதன் மையம் (h, k), ஆரம் r என்ன?',
        },
        hint: {
          en: 'Compare with (x − h)² + (y − k)² = r². A "+" inside the bracket means the center number is negative. The radius is the square root of {r2}.',
          es: 'Compara con (x − h)² + (y − k)² = r². Un "+" dentro del paréntesis significa que el número del centro es negativo. El radio es la raíz cuadrada de {r2}.',
          ta: '(x − h)² + (y − k)² = r² உடன் ஒப்பிடுங்கள். அடைப்புக்குள் "+" இருந்தால், மையத்தின் எண் குறை எண். ஆரம் = {r2}-இன் வர்க்கமூலம்.',
        },
        solution: { en: '{eq}\nCenter: ({h}, {k})\nr = √{r2} = {r}' },
        mistakes: (_v, [h, k, rad]) => [
          [frac(-h.n, h.d), frac(-k.n, k.d), rad],
          [h, k, R(rad.n * rad.n)],
          [frac(-h.n, h.d), frac(-k.n, k.d), R(rad.n * rad.n)],
        ],
      },
      {
        id: 'circle-through',
        fields: ['r²'],
        gen(r) {
          const h = r.int(-6, 6);
          const k = r.int(-6, 6);
          const dx = r.nonzero(-6, 6);
          const dy = r.nonzero(-6, 6);
          const r2 = dx * dx + dy * dy;
          return {
            vars: { C: pt(h, k), P: pt(h + dx, k + dy), pdx: p(dx), pdy: p(dy), r2, dx, dy },
            answer: R(r2),
          };
        },
        prompt: {
          en: 'A circle has its center at C{C}, and the point P{P} is on the circle.\nIts equation is (x − h)² + (y − k)² = r². What is r²?',
          es: 'Una circunferencia tiene centro C{C} y pasa por P{P}.\nSu ecuación es (x − h)² + (y − k)² = r². ¿Cuánto es r²?',
          ta: 'ஒரு வட்டத்தின் மையம் C{C}, அது P{P} வழியாகச் செல்கிறது.\nஅதன் சமன்பாடு (x − h)² + (y − k)² = r². r² என்ன?',
        },
        hint: {
          en: 'The radius is the distance from C to P. r² = (change in x)² + (change in y)². No square root needed.',
          es: 'El radio es la distancia de C a P. r² = (cambio en x)² + (cambio en y)². No hace falta la raíz.',
          ta: 'ஆரம் = C-இலிருந்து P-க்கு உள்ள தொலைவு. r² = (x மாற்றம்)² + (y மாற்றம்)². வர்க்கமூலம் தேவையில்லை.',
        },
        solution: { en: 'r² = {pdx}² + {pdy}²\nr² = {r2}' },
        mistakes: (v) => {
          const dx = Math.abs(n(v, 'dx'));
          const dy = Math.abs(n(v, 'dy'));
          return [[R(dx + dy)], [R((dx + dy) ** 2)], [R(Math.abs(dx * dx - dy * dy) || 2 * dx)]];
        },
      },
    ],
  },
];
