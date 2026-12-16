import { frac, show, type Rational } from '../lib/rational';
import { linear, num, plus } from '../lib/format';
import type { Rng } from '../lib/rng';
import { rootsSkill } from './roots';
import type { L, Skill, Vars } from './types';

/** Quadratic functions: a square-root warm-up, factoring, then solving by factoring, then the quadratic formula. */

const QUADRATIC: L = { en: 'Quadratic functions', es: 'Funciones cuadráticas', ta: 'இருபடிச் சார்புகள்' };

const R = (x: number, d = 1) => frac(x, d);
const n = (v: Vars, k: string) => Number(v[k]);
/** A number inside a sum or product, bracketed when negative: "(−3)". */
const p = (x: number) => (x < 0 ? `(${num(x)})` : `${x}`);

/** "x² − 5x + 6", "2x² + x", "x² − 9". */
function quad(a: number, b: number, c: number, v = 'x'): string {
  const size = Math.abs(b) === 1 ? '' : Math.abs(b);
  const middle = b === 0 ? '' : ` ${b > 0 ? '+' : '−'} ${size}${v}`;
  return `${a === 1 ? '' : num(a)}${v}²${middle}${plus(c)}`;
}
/** "(x + 3)" or "(2x − 1)". */
const factor = (c: number, a = 1) => `(${linear(a, c)})`;

const sorted = (a: Rational, b: Rational): Rational[] => (a.n / a.d <= b.n / b.d ? [a, b] : [b, a]);
const showRoots = (a: Rational[]) => a.map((r) => `x = ${show(r)}`).join(', ');
const showFactors = (a: Rational[]) => a.map((r) => `(x ${r.n < 0 ? '−' : '+'} ${show(R(Math.abs(r.n), r.d))})`).join('');

/** Two different whole numbers from a range. Neither is 0 and they don't cancel out. */
function twoNumbers(r: Rng, lo: number, hi: number): [number, number] {
  for (;;) {
    const a = r.nonzero(lo, hi);
    const b = r.nonzero(lo, hi);
    if (a !== b && a + b !== 0) return a < b ? [a, b] : [b, a];
  }
}

/** x² + bx + c = (x + p)(x + q), with p < q. */
function factorPair([lo, hi]: [number, number]) {
  return {
    vars: {
      poly: quad(1, lo + hi, lo * hi),
      b: num(lo + hi),
      c: num(lo * hi),
      p: num(lo),
      pp: p(lo),
      pq: p(hi),
      factored: factor(lo) + factor(hi),
    } as Vars,
    answer: [R(lo), R(hi)],
  };
}

/** The usual slips: both signs flipped, or just one. */
const flipSigns = (_: Vars, a: Rational[]) => {
  const neg = a.map((r) => R(-r.n, r.d));
  return [
    [neg[0], neg[1]],
    [neg[0], a[1]],
    [a[0], neg[1]],
  ];
};

/** x² + bx + c with two different whole-number roots. */
function rootsOf(r: Rng, lo = -9, hi = 9) {
  const [r1, r2] = twoNumbers(r, lo, hi);
  const b = -(r1 + r2);
  const c = r1 * r2;
  return {
    r1,
    r2,
    b,
    c,
    vars: {
      poly: quad(1, b, c),
      eq: `${quad(1, b, c)} = 0`,
      b: num(b),
      c: num(c),
      nums: `${p(-r1)} × ${p(-r2)} = ${num(c)}`,
      sum: `${num(-r1)} + ${p(-r2)} = ${num(b)}`,
      factored: factor(-r1) + factor(-r2),
      r1: num(r1),
      r2: num(r2),
    } as Vars,
    answer: [R(r1), R(r2)],
  };
}

/** The numbers every quadratic-formula step needs, for ax² + bx + c = 0 with a > 0. */
function formulaVars(a: number, b: number, c: number): Vars {
  const D = b * b - 4 * a * c;
  return {
    eq: `${quad(a, b, c)} = 0`,
    a: num(a),
    b: num(b),
    c: num(c),
    disc: `${p(b)}² − 4 × ${a} × ${p(c)} = ${num(D)}`,
    D: num(D),
    nb: num(-b),
    ta: 2 * a,
  };
}

/** Adds "enter them in any order" under a question with two answers. */
const twoAnswers = (l: Required<L>): L => ({
  en: `${l.en}\nThere are two answers. You can enter them in any order.`,
  es: `${l.es}\nHay dos respuestas. Puedes escribirlas en cualquier orden.`,
  ta: `${l.ta}\nஇரண்டு விடைகள் உண்டு. எந்த வரிசையிலும் எழுதலாம்.`,
});

const FIND_PQ: L = {
  en: 'Factor. Find p and q:\n{poly} = (x + p)(x + q)',
  es: 'Factoriza. Halla p y q:\n{poly} = (x + p)(x + q)',
  ta: 'காரணிப்படுத்துங்கள். p, q-ஐக் கண்டுபிடியுங்கள்:\n{poly} = (x + p)(x + q)',
};
const SOLVE_BY_FACTORING = twoAnswers({
  en: 'Solve by factoring:\n{eq}',
  es: 'Resuelve factorizando:\n{eq}',
  ta: 'காரணிப்படுத்தி x-ஐக் கண்டுபிடியுங்கள்:\n{eq}',
});
const FACTOR_STEPS: L = { en: '{pp} × {pq} = {c}\n{p} + {pq} = {b}\n{poly} = {factored}' };
const SOLVE_STEPS: L = { en: '{eq}\n{nums}\n{sum}\n{factored} = 0\nx = {r1}, x = {r2}' };
const FORMULA_STEPS: L = {
  en: 'a = {a}, b = {b}, c = {c}\nb² − 4ac = {disc}\nx = ({nb} ± √{D}) / {ta}\nx = ({nb} − {s}) / {ta} = {r1}\nx = ({nb} + {s}) / {ta} = {r2}',
};

export const quadraticSkills: Skill[] = [
  rootsSkill(QUADRATIC),
  {
    id: 'quad-factor',
    unit: QUADRATIC,
    title: { en: 'Factoring quadratics', es: 'Factorizar cuadráticas', ta: 'இருபடிக் கோவைகளைக் காரணிப்படுத்துதல்' },
    summary: {
      en: 'Turn x² + 5x + 6 into (x + 2)(x + 3).',
      es: 'Convertir x² + 5x + 6 en (x + 2)(x + 3).',
      ta: 'x² + 5x + 6 என்பதை (x + 2)(x + 3) என்று எழுதுவது.',
    },
    prereqs: [],
    lesson: {
      body: {
        en: 'A quadratic has an x² in it, like x² + 5x + 6. Factoring means writing it as two brackets multiplied together. When you multiply (x + p)(x + q) you get x² + (p + q)x + pq. So look for two numbers that multiply to give the last number and add to give the number in front of x. Watch the signs: if the last number is positive, p and q have the same sign. If it is negative, they have different signs.',
        es: 'Una cuadrática tiene un x², como x² + 5x + 6. Factorizar es escribirla como dos paréntesis que se multiplican. Al multiplicar (x + p)(x + q) sale x² + (p + q)x + pq. Así que busca dos números que multiplicados den el último número y sumados den el número que está delante de x. Cuidado con los signos: si el último número es positivo, p y q tienen el mismo signo. Si es negativo, tienen signos distintos.',
        ta: 'x² இருக்கும் கோவை இருபடிக் கோவை. உதாரணம்: x² + 5x + 6. காரணிப்படுத்துவது என்றால், அதை இரண்டு அடைப்புக்குறிகளின் பெருக்கலாக எழுதுவது. (x + p)(x + q) என்று பெருக்கினால் x² + (p + q)x + pq வரும். அதனால், பெருக்கினால் கடைசி எண்ணும், கூட்டினால் x-க்கு முன் உள்ள எண்ணும் வரும் இரண்டு எண்களைத் தேடுங்கள். குறிகளைக் கவனியுங்கள்: கடைசி எண் + என்றால், p, q இரண்டுக்கும் ஒரே குறி. கடைசி எண் − என்றால், வேறு வேறு குறி.',
      },
      example: {
        en: 'Factor: x² + 5x + 6 = (x + p)(x + q)\nMultiply to 6: 2 × 3 = 6\nAdd to 5: 2 + 3 = 5\nAnswer: x² + 5x + 6 = (x + 2)(x + 3)',
        es: 'Factoriza: x² + 5x + 6 = (x + p)(x + q)\nMultiplicados dan 6: 2 × 3 = 6\nSumados dan 5: 2 + 3 = 5\nRespuesta: x² + 5x + 6 = (x + 2)(x + 3)',
        ta: 'காரணிப்படுத்துங்கள்: x² + 5x + 6 = (x + p)(x + q)\nபெருக்கினால் 6: 2 × 3 = 6\nகூட்டினால் 5: 2 + 3 = 5\nவிடை: x² + 5x + 6 = (x + 2)(x + 3)',
      },
    },
    teacherNotes: [
      'Students enter p and q from (x + p)(x + q), so (x − 3) is entered as −3. p and q can go in either order when both brackets start with x.',
      'Common mistake: finding numbers that multiply to c but not checking that they add to b.',
      'Common mistake: losing the signs. Have them multiply the brackets back out to check.',
      'For 2x² + … the two brackets are different, so the order matters there.',
    ],
    templates: [
      {
        id: 'quad-factor-basic',
        fields: ['p', 'q'],
        anyOrder: true,
        display: showFactors,
        gen: (r) => factorPair(twoNumbers(r, 1, 9)),
        prompt: FIND_PQ,
        hint: {
          en: 'Find two numbers that multiply to {c} and add to {b}.',
          es: 'Busca dos números que multiplicados den {c} y sumados den {b}.',
          ta: 'பெருக்கினால் {c}, கூட்டினால் {b} வரும் இரண்டு எண்களைக் கண்டுபிடியுங்கள்.',
        },
        solution: FACTOR_STEPS,
        mistakes: flipSigns,
      },
      {
        id: 'quad-factor-minus',
        fields: ['p', 'q'],
        anyOrder: true,
        display: showFactors,
        gen: (r) => factorPair(twoNumbers(r, -9, -1)),
        prompt: FIND_PQ,
        hint: {
          en: 'Find two numbers that multiply to {c} and add to {b}. They multiply to a positive but add to a negative, so both are negative.',
          es: 'Busca dos números que multiplicados den {c} y sumados den {b}. Multiplicados dan positivo pero sumados dan negativo, así que los dos son negativos.',
          ta: 'பெருக்கினால் {c}, கூட்டினால் {b} வரும் இரண்டு எண்களைக் கண்டுபிடியுங்கள். பெருக்கினால் +, கூட்டினால் − வருவதால், இரண்டுமே − எண்கள்.',
        },
        solution: FACTOR_STEPS,
        mistakes: flipSigns,
      },
      {
        id: 'quad-factor-mixed',
        fields: ['p', 'q'],
        anyOrder: true,
        display: showFactors,
        gen(r) {
          const a = r.int(1, 9);
          let b = r.int(1, 9);
          while (b === a) b = r.int(1, 9);
          return factorPair([-a, b]);
        },
        prompt: FIND_PQ,
        hint: {
          en: 'Find two numbers that multiply to {c} and add to {b}. The last number is negative, so one is positive and one is negative.',
          es: 'Busca dos números que multiplicados den {c} y sumados den {b}. El último número es negativo, así que uno es positivo y el otro negativo.',
          ta: 'பெருக்கினால் {c}, கூட்டினால் {b} வரும் இரண்டு எண்களைக் கண்டுபிடியுங்கள். கடைசி எண் − என்பதால், ஒன்று + எண், மற்றது − எண்.',
        },
        solution: FACTOR_STEPS,
        mistakes: flipSigns,
      },
      {
        id: 'quad-factor-area',
        fields: ['q'],
        gen(r) {
          const [a, b] = twoNumbers(r, 1, 9);
          return { vars: { poly: quad(1, a + b, a * b), side: linear(1, a), a, q: b, c: a * b, b: a + b }, answer: R(b) };
        },
        prompt: {
          en: 'The area of a rectangle garden is {poly}. One side is {side}. The other side is x + q. Find q.',
          es: 'El área de un jardín en forma de rectángulo es {poly}. Un lado mide {side}. El otro lado mide x + q. Halla q.',
          ta: 'ஒரு செவ்வகத் தோட்டத்தின் பரப்பளவு {poly}. ஒரு பக்கம் {side}. இன்னொரு பக்கம் x + q. q-ஐக் கண்டுபிடியுங்கள்.',
        },
        hint: {
          en: 'Area is side × side, so {poly} is ({side})(x + q). The numbers {a} and q multiply to {c}.',
          es: 'El área es lado × lado, así que {poly} es ({side})(x + q). Los números {a} y q multiplicados dan {c}.',
          ta: 'பரப்பளவு = பக்கம் × பக்கம். அதனால் {poly} என்பது ({side})(x + q). {a}-ஐயும் q-ஐயும் பெருக்கினால் {c}.',
        },
        solution: { en: '{poly} = ({side})(x + q)\n{a} × q = {c}\nq = {q}\n{a} + {q} = {b}' },
      },
      {
        id: 'quad-factor-squares',
        fields: ['p', 'q'],
        anyOrder: true,
        display: showFactors,
        gen(r) {
          const k = r.int(2, 12);
          return { vars: { poly: quad(1, 0, -k * k), k, kk: k * k }, answer: [R(-k), R(k)] };
        },
        prompt: FIND_PQ,
        hint: {
          en: 'There is no x term, so p and q add to 0: they are the same number with opposite signs. Which number squared is {kk}?',
          es: 'No hay término con x, así que p y q suman 0: son el mismo número con signos opuestos. ¿Qué número al cuadrado da {kk}?',
          ta: 'நடுவில் x இல்லை. அதனால் p, q கூட்டினால் 0: ஒரே எண், எதிர் குறிகள். எந்த எண்ணின் வர்க்கம் {kk}?',
        },
        solution: { en: '{k}² = {kk}\n−{k} + {k} = 0\n{poly} = (x − {k})(x + {k})' },
        mistakes: (v) => [
          [R(n(v, 'k')), R(n(v, 'k'))],
          [R(-n(v, 'k')), R(-n(v, 'k'))],
          [R(-n(v, 'kk')), R(1)],
        ],
      },
      {
        id: 'quad-factor-common',
        fields: ['k', 'm'],
        display: (a) => `k = ${show(a[0])}, m = ${show(a[1])}`,
        gen(r) {
          const k = r.int(2, 9);
          const m = r.nonzero(-9, 9);
          return {
            vars: { poly: quad(k, k * m, 0), k, m: num(m), km: num(k * m), factored: `${k}x${factor(m)}`, mn: m },
            answer: [R(k), R(m)],
          };
        },
        prompt: {
          en: 'Take out everything the two terms share. k is the biggest number you can take out. Find k and m:\n{poly} = kx(x + m)',
          es: 'Saca todo lo que comparten los dos términos. k es el número más grande que puedes sacar. Halla k y m:\n{poly} = kx(x + m)',
          ta: 'இரண்டிலும் பொதுவாக இருப்பதை வெளியே எடுங்கள். k என்பது வெளியே எடுக்கக்கூடிய மிகப் பெரிய எண். k, m-ஐக் கண்டுபிடியுங்கள்:\n{poly} = kx(x + m)',
        },
        hint: {
          en: 'Both terms have an x, and both can be divided by {k}. So k = {k}. Then m is {km} divided by {k}.',
          es: 'Los dos términos tienen x y los dos se pueden dividir entre {k}. Así que k = {k}. Luego m es {km} dividido entre {k}.',
          ta: 'இரண்டிலும் x இருக்கிறது. இரண்டையும் {k}-ஆல் வகுக்கலாம். அதனால் k = {k}. பிறகு {km}-ஐ {k}-ஆல் வகுத்தால் m.',
        },
        solution: { en: 'k = {k}\nm = {km} / {k} = {m}\n{poly} = {factored}' },
        mistakes: (v) => [
          [R(n(v, 'k')), R(-n(v, 'mn'))],
          [R(n(v, 'k')), R(n(v, 'k') * n(v, 'mn'))],
        ],
      },
      {
        id: 'quad-factor-lead',
        fields: ['p', 'q'],
        display: (a) => `p = ${show(a[0])}, q = ${show(a[1])}`,
        gen(r) {
          // a is prime and doesn't divide p, so there is only one way to factor it.
          const a = r.pick([2, 3, 5]);
          let pn = r.nonzero(-7, 7);
          while (pn % a === 0) pn = r.nonzero(-7, 7);
          const q = r.nonzero(-6, 6);
          const b = pn + a * q;
          return {
            vars: { poly: quad(a, b, pn * q), a, b: num(b), c: num(pn * q), pp: p(pn), p: num(pn), pq: p(q), factored: factor(pn, a) + factor(q), pn, qn: q },
            answer: [R(pn), R(q)],
          };
        },
        prompt: {
          en: 'Factor. Find p and q:\n{poly} = ({a}x + p)(x + q)',
          es: 'Factoriza. Halla p y q:\n{poly} = ({a}x + p)(x + q)',
          ta: 'காரணிப்படுத்துங்கள். p, q-ஐக் கண்டுபிடியுங்கள்:\n{poly} = ({a}x + p)(x + q)',
        },
        hint: {
          en: 'p × q must be {c}. The x terms must add up too: p + {a} × q must be {b}. Try the pairs that multiply to {c}.',
          es: 'p × q debe ser {c}. Los términos con x también deben cuadrar: p + {a} × q debe ser {b}. Prueba los pares que multiplicados dan {c}.',
          ta: 'p × q = {c} வர வேண்டும். p + {a} × q = {b} வர வேண்டும். பெருக்கினால் {c} வரும் எண் ஜோடிகளை முயற்சி செய்யுங்கள்.',
        },
        solution: { en: '{pp} × {pq} = {c}\n{p} + {a} × {pq} = {b}\n{poly} = {factored}' },
        mistakes: (v) => [
          [R(n(v, 'qn')), R(n(v, 'pn'))],
          [R(-n(v, 'pn')), R(-n(v, 'qn'))],
          [R(-n(v, 'pn')), R(n(v, 'qn'))],
        ],
      },
    ],
  },
  {
    id: 'quad-solve',
    unit: QUADRATIC,
    title: { en: 'Solving by factoring', es: 'Resolver factorizando', ta: 'காரணிப்படுத்தித் தீர்த்தல்' },
    summary: {
      en: 'Find the x-values that make a quadratic equal 0.',
      es: 'Hallar los valores de x que hacen que una cuadrática sea 0.',
      ta: 'இருபடிக் கோவை 0 ஆக, x எந்த எண்கள் என்று கண்டுபிடிப்பது.',
    },
    prereqs: ['quad-factor'],
    lesson: {
      body: {
        en: 'If two things multiply to give 0, one of them must be 0. So if (x − 2)(x − 3) = 0, then x − 2 = 0 or x − 3 = 0. That is why a quadratic usually has two answers. Steps: move everything to one side so the other side is 0, factor, then set each bracket equal to 0. For a function like f(x) = x² − 5x + 6, these x-values are called the zeros. They are where the graph crosses the x-axis.',
        es: 'Si dos cosas multiplicadas dan 0, una de ellas tiene que ser 0. Así que si (x − 2)(x − 3) = 0, entonces x − 2 = 0 o x − 3 = 0. Por eso una cuadrática suele tener dos respuestas. Pasos: pasa todo a un lado para que el otro sea 0, factoriza y luego iguala cada paréntesis a 0. En una función como f(x) = x² − 5x + 6, esos valores de x se llaman ceros. Son los puntos donde la gráfica cruza el eje x.',
        ta: 'இரண்டைப் பெருக்கினால் 0 வந்தால், அவற்றில் ஒன்று 0 ஆக இருக்க வேண்டும். (x − 2)(x − 3) = 0 என்றால், x − 2 = 0 அல்லது x − 3 = 0. அதனால் தான் பெரும்பாலும் இரண்டு விடைகள் வரும். செய்யும் முறை: எல்லாவற்றையும் ஒரு பக்கம் கொண்டு வந்து மறுபக்கம் 0 ஆக்குங்கள். காரணிப்படுத்துங்கள். பிறகு ஒவ்வொரு அடைப்புக்குறியையும் 0-க்குச் சமமாக்குங்கள். f(x) = x² − 5x + 6 மாதிரி சார்பில், இந்த x மதிப்புகளைப் பூச்சியங்கள் என்று சொல்வோம். வரைபடம் x-அச்சை வெட்டும் இடங்கள் இவை.',
      },
      example: {
        en: 'x² − 5x + 6 = 0\nFactor: (x − 2)(x − 3) = 0\nFirst bracket: x − 2 = 0\nSecond bracket: x − 3 = 0\nAnswers: x = 2, x = 3',
        es: 'x² − 5x + 6 = 0\nFactoriza: (x − 2)(x − 3) = 0\nPrimer paréntesis: x − 2 = 0\nSegundo paréntesis: x − 3 = 0\nRespuestas: x = 2, x = 3',
        ta: 'x² − 5x + 6 = 0\nகாரணிப்படுத்துங்கள்: (x − 2)(x − 3) = 0\nமுதல் அடைப்புக்குறி: x − 2 = 0\nஇரண்டாவது அடைப்புக்குறி: x − 3 = 0\nவிடைகள்: x = 2, x = 3',
      },
    },
    teacherNotes: [
      'The two answers can be entered in either order.',
      'Common mistake: reading the answers straight off the brackets, so (x − 2) gives −2 instead of 2.',
      'Common mistake: factoring before one side is 0. x² + 5x = 6 must become x² + 5x − 6 = 0 first.',
      'Common mistake: dividing x² = 5x by x, which loses the answer x = 0.',
      'In stories about lengths, the negative answer is thrown away. Ask why.',
    ],
    templates: [
      {
        id: 'quad-solve-basic',
        fields: ['x₁', 'x₂'],
        anyOrder: true,
        display: showRoots,
        gen(r) {
          const q = rootsOf(r);
          return { vars: { ...q.vars, l1: linear(1, -q.r1), l2: linear(1, -q.r2) }, answer: q.answer };
        },
        prompt: twoAnswers({ en: 'Solve for x:\n{factored} = 0', es: 'Resuelve para x:\n{factored} = 0', ta: 'x-ஐக் கண்டுபிடியுங்கள்:\n{factored} = 0' }),
        hint: {
          en: 'The two brackets multiply to 0, so one of them must be 0. Solve {l1} = 0, then solve {l2} = 0.',
          es: 'Los dos paréntesis multiplicados dan 0, así que uno de ellos es 0. Resuelve {l1} = 0 y luego {l2} = 0.',
          ta: 'இரண்டு அடைப்புக்குறிகளையும் பெருக்கினால் 0. அதனால் ஒன்று 0 ஆக வேண்டும். முதலில் {l1} = 0, பிறகு {l2} = 0 என்று கண்டுபிடியுங்கள்.',
        },
        solution: { en: '{l1} = 0, x = {r1}\n{l2} = 0, x = {r2}' },
        mistakes: flipSigns,
      },
      {
        id: 'quad-solve-factor',
        fields: ['x₁', 'x₂'],
        anyOrder: true,
        display: showRoots,
        gen: (r) => rootsOf(r),
        prompt: SOLVE_BY_FACTORING,
        hint: {
          en: 'Find two numbers that multiply to {c} and add to {b}. Write the two brackets, then set each one equal to 0.',
          es: 'Busca dos números que multiplicados den {c} y sumados den {b}. Escribe los dos paréntesis y luego iguala cada uno a 0.',
          ta: 'பெருக்கினால் {c}, கூட்டினால் {b} வரும் இரண்டு எண்களைக் கண்டுபிடியுங்கள். இரண்டு அடைப்புக்குறிகளை எழுதி, ஒவ்வொன்றையும் 0-க்குச் சமமாக்குங்கள்.',
        },
        solution: SOLVE_STEPS,
        mistakes: flipSigns,
      },
      {
        id: 'quad-solve-common',
        fields: ['x₁', 'x₂'],
        anyOrder: true,
        display: showRoots,
        gen(r) {
          const k = r.nonzero(-12, 12);
          return {
            vars: { eq: `${quad(1, -k, 0)} = 0`, factored: `x${factor(-k)}`, l: linear(1, -k), k: num(k), kn: k },
            answer: sorted(R(0), R(k)),
          };
        },
        prompt: SOLVE_BY_FACTORING,
        hint: {
          en: 'Both terms have an x, so take it out: {factored} = 0. Either x = 0 or {l} = 0.',
          es: 'Los dos términos tienen x, así que sácala: {factored} = 0. O bien x = 0 o bien {l} = 0.',
          ta: 'இரண்டிலும் x இருக்கிறது. அதை வெளியே எடுங்கள்: {factored} = 0. x = 0 அல்லது {l} = 0.',
        },
        solution: { en: '{factored} = 0\nx = 0\n{l} = 0, x = {k}' },
        mistakes: (v) => [
          [R(0), R(-n(v, 'kn'))],
          [R(1), R(n(v, 'kn'))],
          [R(-n(v, 'kn')), R(n(v, 'kn'))],
        ],
      },
      {
        id: 'quad-solve-zeros',
        fields: ['x₁', 'x₂'],
        anyOrder: true,
        display: showRoots,
        gen: (r) => rootsOf(r),
        prompt: twoAnswers({
          en: 'Find the zeros of this function:\nf(x) = {poly}',
          es: 'Halla los ceros de esta función:\nf(x) = {poly}',
          ta: 'இந்தச் சார்பின் பூச்சியங்களைக் கண்டுபிடியுங்கள்:\nf(x) = {poly}',
        }),
        hint: {
          en: 'The zeros are the x-values where f(x) is 0. So solve {eq} by factoring.',
          es: 'Los ceros son los valores de x donde f(x) es 0. Así que resuelve {eq} factorizando.',
          ta: 'f(x) = 0 ஆகும் x மதிப்புகள் தான் பூச்சியங்கள். அதனால் {eq} என்பதைக் காரணிப்படுத்திக் கண்டுபிடியுங்கள்.',
        },
        solution: SOLVE_STEPS,
        mistakes: flipSigns,
      },
      {
        id: 'quad-solve-numbers',
        fields: ['x'],
        gen(r) {
          const x = r.int(3, 15);
          return { vars: { m: x * (x + 1), x, y: x + 1 }, answer: R(x) };
        },
        prompt: {
          en: 'Two consecutive positive whole numbers multiply to give {m}. What is the smaller number?',
          es: 'Dos números enteros positivos consecutivos multiplicados dan {m}. ¿Cuál es el menor?',
          ta: 'அடுத்தடுத்த இரண்டு முழு எண்களைப் பெருக்கினால் {m}. இரண்டும் 0-ஐ விடப் பெரியவை. சிறிய எண் எது?',
        },
        hint: {
          en: 'Call the numbers x and x + 1. Then x(x + 1) = {m}, so x² + x − {m} = 0. Factor it and keep the positive answer.',
          es: 'Llama x y x + 1 a los números. Entonces x(x + 1) = {m}, así que x² + x − {m} = 0. Factoriza y quédate con la respuesta positiva.',
          ta: 'எண்கள் x, x + 1 என்று வையுங்கள். x(x + 1) = {m}. அதனால் x² + x − {m} = 0. காரணிப்படுத்தி, + விடையை மட்டும் எடுங்கள்.',
        },
        solution: { en: 'x(x + 1) = {m}\nx² + x − {m} = 0\n(x − {x})(x + {y}) = 0\nx = {x}, x = −{y}\nx > 0, x = {x}' },
        mistakes: (v) => [[R(n(v, 'y'))], [R(n(v, 'x') - 1)]],
      },
      {
        id: 'quad-solve-garden',
        fields: ['x'],
        gen(r) {
          const w = r.int(3, 12);
          const k = r.int(2, 8);
          const area = w * (w + k);
          return { vars: { k, w, l: w + k, area, eq: `${quad(1, k, -area)} = 0` }, answer: R(w) };
        },
        prompt: {
          en: 'A rectangle garden is {k} m longer than it is wide. Its area is {area} square metres. How wide is it, in metres?',
          es: 'Un jardín en forma de rectángulo mide {k} m más de largo que de ancho. Su área es de {area} metros cuadrados. ¿Cuánto mide de ancho, en metros?',
          ta: 'ஒரு செவ்வகத் தோட்டத்தின் நீளம், அகலத்தை விட {k} மீட்டர் அதிகம். பரப்பளவு {area} சதுர மீட்டர். அகலம் எத்தனை மீட்டர்?',
        },
        hint: {
          en: 'Let x be the width. The length is x + {k}, so x(x + {k}) = {area}. Move everything to one side: {eq}. A width cannot be negative.',
          es: 'Sea x el ancho. El largo es x + {k}, así que x(x + {k}) = {area}. Pasa todo a un lado: {eq}. Un ancho no puede ser negativo.',
          ta: 'அகலம் x என்று வையுங்கள். நீளம் x + {k}. அதனால் x(x + {k}) = {area}. எல்லாவற்றையும் ஒரு பக்கம் கொண்டு வாருங்கள்: {eq}. அகலம் − எண்ணாக இருக்க முடியாது.',
        },
        solution: { en: 'x(x + {k}) = {area}\n{eq}\n(x − {w})(x + {l}) = 0\nx = {w}, x = −{l}\nx > 0, x = {w}' },
        mistakes: (v) => [[R(n(v, 'l'))], [R(n(v, 'w') + 1)]],
      },
      {
        id: 'quad-solve-rearrange',
        fields: ['x₁', 'x₂'],
        anyOrder: true,
        display: showRoots,
        gen(r) {
          const q = rootsOf(r);
          return { vars: { ...q.vars, start: `${quad(1, q.b, 0)} = ${num(-q.c)}` }, answer: q.answer };
        },
        prompt: twoAnswers({ en: 'Solve for x:\n{start}', es: 'Resuelve para x:\n{start}', ta: 'x-ஐக் கண்டுபிடியுங்கள்:\n{start}' }),
        hint: {
          en: 'First make one side 0: {eq}. Then factor.',
          es: 'Primero haz que un lado sea 0: {eq}. Luego factoriza.',
          ta: 'முதலில் ஒரு பக்கத்தை 0 ஆக்குங்கள்: {eq}. பிறகு காரணிப்படுத்துங்கள்.',
        },
        solution: SOLVE_STEPS,
        mistakes: flipSigns,
      },
    ],
  },
  {
    id: 'quad-formula',
    unit: QUADRATIC,
    title: { en: 'The quadratic formula', es: 'La fórmula cuadrática', ta: 'இருபடிச் சூத்திரம்' },
    summary: {
      en: 'A formula that solves any quadratic, even ones that do not factor.',
      es: 'Una fórmula que resuelve cualquier cuadrática, aunque no se pueda factorizar.',
      ta: 'காரணிப்படுத்த முடியாதவை உட்பட, எந்த இருபடிச் சமன்பாட்டுக்கும் விடை தரும் சூத்திரம்.',
    },
    prereqs: ['quad-solve'],
    lesson: {
      body: {
        en: 'Some quadratics are hard or impossible to factor with whole numbers. The quadratic formula always works. First write the equation as ax² + bx + c = 0 and read off a, b and c with their signs.\nx = (−b ± √(b² − 4ac)) / 2a\nThe ± means you do it twice: once with + and once with −. The part under the root, b² − 4ac, is called the discriminant. If it is positive there are two answers. If it is 0 there is one answer. If it is negative there are no real answers, because no real number squared is negative.',
        es: 'Algunas cuadráticas son difíciles o imposibles de factorizar con números enteros. La fórmula cuadrática siempre funciona. Primero escribe la ecuación como ax² + bx + c = 0 y anota a, b y c con sus signos.\nx = (−b ± √(b² − 4ac)) / 2a\nEl ± significa que lo haces dos veces: una con + y otra con −. La parte dentro de la raíz, b² − 4ac, se llama discriminante. Si es positivo, hay dos respuestas. Si es 0, hay una. Si es negativo, no hay respuestas reales, porque ningún número real al cuadrado es negativo.',
        ta: 'சில இருபடிச் சமன்பாடுகளை முழு எண்களால் காரணிப்படுத்துவது கடினம், சிலவற்றை முடியவே முடியாது. இருபடிச் சூத்திரம் எப்போதும் வேலை செய்யும். முதலில் சமன்பாட்டை ax² + bx + c = 0 என்று எழுதி, a, b, c-ஐ அவற்றின் குறிகளோடு எடுங்கள்.\nx = (−b ± √(b² − 4ac)) / 2a\n± என்றால் இரண்டு முறை செய்ய வேண்டும்: ஒரு முறை +, ஒரு முறை −. √ உள்ளே இருக்கும் b² − 4ac-இன் பெயர் தன்மைக்காட்டி. அது 0-ஐ விடப் பெரியது என்றால் இரண்டு விடைகள். 0 என்றால் ஒரே விடை. 0-ஐ விடச் சிறியது என்றால் மெய் விடை இல்லை, ஏனென்றால் எந்த மெய் எண்ணின் வர்க்கமும் − ஆக வராது.',
      },
      example: {
        en: '2x² − 5x − 3 = 0\nRead off: a = 2, b = −5, c = −3\nDiscriminant: (−5)² − 4 × 2 × (−3) = 49\nPut it in the formula: x = (5 ± √49) / 4\nWith +: x = (5 + 7) / 4 = 3\nWith −: x = (5 − 7) / 4 = −1/2',
        es: '2x² − 5x − 3 = 0\nAnota: a = 2, b = −5, c = −3\nDiscriminante: (−5)² − 4 × 2 × (−3) = 49\nPonlo en la fórmula: x = (5 ± √49) / 4\nCon +: x = (5 + 7) / 4 = 3\nCon −: x = (5 − 7) / 4 = −1/2',
        ta: '2x² − 5x − 3 = 0\nஎடுத்துக்கொள்ளுங்கள்: a = 2, b = −5, c = −3\nதன்மைக்காட்டி: (−5)² − 4 × 2 × (−3) = 49\nசூத்திரத்தில் போடுங்கள்: x = (5 ± √49) / 4\n+ போட்டால்: x = (5 + 7) / 4 = 3\n− போட்டால்: x = (5 − 7) / 4 = −1/2',
      },
    },
    teacherNotes: [
      'Common mistake: −b when b is already negative. If b = −5, then −b = 5.',
      'Common mistake: b² − 4ac with a negative c. Minus a negative becomes plus.',
      'Common mistake: dividing only the root by 2a, not the whole top.',
      'Decimal questions give the square root, so students do not need a root button. Answers are rounded to 2 decimal places.',
      'The two answers can be entered in either order.',
    ],
    templates: [
      {
        id: 'quad-formula-basic',
        fields: ['D'],
        gen(r) {
          const a = r.int(1, 4);
          const b = r.nonzero(-9, 9);
          const c = r.nonzero(-6, 6);
          return { vars: { ...formulaVars(a, b, c), an: a, bn: b, cn: c }, answer: R(b * b - 4 * a * c) };
        },
        prompt: {
          en: 'Find the discriminant of this equation, D = b² − 4ac.\n{eq}',
          es: 'Halla el discriminante de esta ecuación, D = b² − 4ac.\n{eq}',
          ta: 'இந்தச் சமன்பாட்டின் தன்மைக்காட்டியைக் கண்டுபிடியுங்கள், D = b² − 4ac.\n{eq}',
        },
        hint: {
          en: 'Read off the numbers with their signs: a = {a}, b = {b}, c = {c}. Work out b² first, then take away 4 × a × c.',
          es: 'Anota los números con sus signos: a = {a}, b = {b}, c = {c}. Calcula primero b² y luego resta 4 × a × c.',
          ta: 'எண்களைக் குறிகளோடு எடுங்கள்: a = {a}, b = {b}, c = {c}. முதலில் b² கண்டுபிடியுங்கள். பிறகு அதிலிருந்து 4 × a × c-ஐக் கழியுங்கள்.',
        },
        solution: { en: 'a = {a}, b = {b}, c = {c}\nD = {disc}' },
        mistakes: (v) => {
          const [a, b, c] = [n(v, 'an'), n(v, 'bn'), n(v, 'cn')];
          return [[R(b * b + 4 * a * c)], [R(-b * b - 4 * a * c)], [R(2 * b - 4 * a * c)]];
        },
      },
      {
        id: 'quad-formula-whole',
        fields: ['x₁', 'x₂'],
        anyOrder: true,
        display: showRoots,
        gen(r) {
          const q = rootsOf(r, -8, 8);
          return { vars: { ...formulaVars(1, q.b, q.c), s: q.r2 - q.r1, r1: num(q.r1), r2: num(q.r2) }, answer: q.answer };
        },
        prompt: twoAnswers({
          en: 'Solve with the quadratic formula:\n{eq}',
          es: 'Resuelve con la fórmula cuadrática:\n{eq}',
          ta: 'இருபடிச் சூத்திரத்தால் x-ஐக் கண்டுபிடியுங்கள்:\n{eq}',
        }),
        hint: {
          en: 'a = {a}, b = {b}, c = {c}. Work out b² − 4ac first. Then x = (−b ± √(b² − 4ac)) / 2a.',
          es: 'a = {a}, b = {b}, c = {c}. Calcula primero b² − 4ac. Luego x = (−b ± √(b² − 4ac)) / 2a.',
          ta: 'a = {a}, b = {b}, c = {c}. முதலில் b² − 4ac கண்டுபிடியுங்கள். பிறகு x = (−b ± √(b² − 4ac)) / 2a.',
        },
        solution: FORMULA_STEPS,
        mistakes: flipSigns,
      },
      {
        id: 'quad-formula-count',
        fields: ['n'],
        gen(r) {
          const count = r.int(0, 2);
          for (;;) {
            let a = r.int(1, 4);
            let b = r.nonzero(-9, 9);
            let c = r.nonzero(-9, 9);
            if (count === 1) {
              // (kx − m)² = 0 has exactly one solution.
              const k = r.int(1, 3);
              const m = r.nonzero(-5, 5);
              [a, b, c] = [k * k, -2 * k * m, m * m];
            }
            const D = b * b - 4 * a * c;
            if (Math.sign(D) + 1 !== count) continue;
            return { vars: { ...formulaVars(a, b, c), compare: `D ${'<=>'[count]} 0`, count }, answer: R(count) };
          }
        },
        prompt: {
          en: 'How many real solutions does this equation have? Enter 0, 1 or 2.\n{eq}',
          es: '¿Cuántas soluciones reales tiene esta ecuación? Escribe 0, 1 o 2.\n{eq}',
          ta: 'இந்தச் சமன்பாட்டுக்கு எத்தனை மெய் விடைகள் உண்டு? 0, 1 அல்லது 2 என்று எழுதுங்கள்.\n{eq}',
        },
        hint: {
          en: 'Work out the discriminant, b² − 4ac. Positive means 2 solutions, zero means 1, and negative means 0.',
          es: 'Calcula el discriminante, b² − 4ac. Positivo significa 2 soluciones, cero significa 1 y negativo significa 0.',
          ta: 'தன்மைக்காட்டி b² − 4ac கண்டுபிடியுங்கள். 0-ஐ விடப் பெரியது என்றால் 2 விடைகள், 0 என்றால் 1, 0-ஐ விடச் சிறியது என்றால் 0.',
        },
        solution: { en: 'D = {disc}\n{compare}, n = {count}' },
        mistakes: () => [[R(0)], [R(1)], [R(2)], [R(3)]],
      },
      {
        id: 'quad-formula-fraction',
        fields: ['x₁', 'x₂'],
        anyOrder: true,
        display: showRoots,
        gen(r) {
          // (ax − m)(x − k) = 0, where m/a is not a whole number.
          const a = r.pick([2, 3, 5]);
          let m = r.nonzero(-7, 7);
          while (m % a === 0) m = r.nonzero(-7, 7);
          const k = r.nonzero(-5, 5);
          const answer = sorted(R(m, a), R(k));
          return {
            vars: { ...formulaVars(a, -(m + a * k), m * k), s: Math.abs(m - a * k), r1: show(answer[0]), r2: show(answer[1]) },
            answer,
          };
        },
        prompt: twoAnswers({
          en: 'Solve with the quadratic formula. Enter your answers as a fraction or decimal.\n{eq}',
          es: 'Resuelve con la fórmula cuadrática. Escribe tus respuestas como fracción o decimal.\n{eq}',
          ta: 'இருபடிச் சூத்திரத்தால் x-ஐக் கண்டுபிடியுங்கள். விடைகளைப் பின்னமாகவோ தசம எண்ணாகவோ எழுதுங்கள்.\n{eq}',
        }),
        hint: {
          en: 'a = {a}, b = {b}, c = {c}. The discriminant is {D}. Then x = ({nb} ± √{D}) / {ta}.',
          es: 'a = {a}, b = {b}, c = {c}. El discriminante es {D}. Luego x = ({nb} ± √{D}) / {ta}.',
          ta: 'a = {a}, b = {b}, c = {c}. தன்மைக்காட்டி {D}. பிறகு x = ({nb} ± √{D}) / {ta}.',
        },
        solution: FORMULA_STEPS,
        mistakes: flipSigns,
      },
      {
        id: 'quad-formula-ball',
        fields: ['t'],
        gen(r) {
          // −5t² + vt + c = −5(t − T)(t + s): it lands after T seconds.
          const T = r.int(3, 6);
          const s = r.int(1, 2);
          const v = 5 * (T - s);
          const c = 5 * T * s;
          const b = s - T;
          const D = (T + s) ** 2;
          return {
            vars: {
              v,
              c,
              eq: `−5t² + ${v}t + ${c} = 0`,
              simple: `${quad(1, b, -T * s, 't')} = 0`,
              disc: `${p(b)}² − 4 × 1 × ${p(-T * s)} = ${D}`,
              D,
              nb: -b,
              sq: T + s,
              T,
              s,
            },
            answer: R(T),
          };
        },
        prompt: {
          en: 'You throw a ball up from a roof {c} m high. After t seconds, its height in metres is:\nh = −5t² + {v}t + {c}\nAfter how many seconds does it hit the ground?',
          es: 'Lanzas una pelota hacia arriba desde un techo de {c} m de alto. Después de t segundos, su altura en metros es:\nh = −5t² + {v}t + {c}\n¿Después de cuántos segundos llega al suelo?',
          ta: '{c} மீட்டர் உயர மாடியிலிருந்து ஒரு பந்தை மேலே எறிகிறீர்கள். t வினாடி கழித்து அதன் உயரம் (மீட்டரில்):\nh = −5t² + {v}t + {c}\nஎத்தனை வினாடி கழித்து அது தரையில் விழும்?',
        },
        hint: {
          en: 'On the ground the height is 0, so {eq}. Divide everything by −5: {simple}. Use the formula and keep the positive answer.',
          es: 'En el suelo la altura es 0, así que {eq}. Divide todo entre −5: {simple}. Usa la fórmula y quédate con la respuesta positiva.',
          ta: 'தரையில் உயரம் 0. அதனால் {eq}. எல்லாவற்றையும் −5-ஆல் வகுக்கவும்: {simple}. சூத்திரத்தைப் பயன்படுத்தி, + விடையை மட்டும் எடுங்கள்.',
        },
        solution: { en: '{eq}\n{simple}\nb² − 4ac = {disc}\nt = ({nb} ± √{D}) / 2\nt = ({nb} − {sq}) / 2 = −{s}\nt = ({nb} + {sq}) / 2 = {T}\nt > 0, t = {T}' },
        mistakes: (v) => [[R(n(v, 's'))], [R(n(v, 'T') + n(v, 's'))], [R(n(v, 'T') - 1)]],
      },
      {
        id: 'quad-formula-decimal',
        fields: ['x₁', 'x₂'],
        anyOrder: true,
        display: (a) => a.map((r) => `x ≈ ${(r.n / r.d).toFixed(2).replace('-', '−')}`).join(', '),
        gen(r) {
          for (;;) {
            const a = r.pick([1, 1, 2, 3]);
            const b = r.nonzero(-9, 9);
            const c = r.nonzero(-9, 9);
            const D = b * b - 4 * a * c;
            if (D <= 0 || Number.isInteger(Math.sqrt(D))) continue;
            const root = Math.sqrt(D).toFixed(4);
            const solve = (s: number) => [(-b - s) / (2 * a), (-b + s) / (2 * a)];
            const exact = solve(Math.sqrt(D));
            const places = exact.map((x) => x.toFixed(2));
            // The root we give must lead to the same 2-place answers, and none may end in 0 (2.5 for 2.50).
            if (solve(Number(root)).some((x, i) => x.toFixed(2) !== places[i]) || places.some((s) => s.endsWith('0'))) continue;
            return {
              vars: { ...formulaVars(a, b, c), s: root, r1: places[0].replace('-', '−'), r2: places[1].replace('-', '−') },
              answer: exact.map((x) => R(Math.round(x * 1e6), 1e6)),
            };
          }
        },
        prompt: twoAnswers({
          en: 'This one does not factor, so use the quadratic formula. Round your answers to 2 decimal places.\n{eq}\nThis will help: √{D} ≈ {s}',
          es: 'Esta no se puede factorizar, así que usa la fórmula cuadrática. Redondea tus respuestas a 2 decimales.\n{eq}\nEsto te ayudará: √{D} ≈ {s}',
          ta: 'இதைக் காரணிப்படுத்த முடியாது. இருபடிச் சூத்திரத்தைப் பயன்படுத்துங்கள். விடைகளை 2 தசம இடங்கள் வரை எழுதுங்கள்.\n{eq}\nஇது உதவும்: √{D} ≈ {s}',
        }),
        hint: {
          en: 'a = {a}, b = {b}, c = {c}. So x = ({nb} ± {s}) / {ta}. Do it once with + and once with −.',
          es: 'a = {a}, b = {b}, c = {c}. Entonces x = ({nb} ± {s}) / {ta}. Hazlo una vez con + y otra con −.',
          ta: 'a = {a}, b = {b}, c = {c}. அதனால் x = ({nb} ± {s}) / {ta}. ஒரு முறை +, ஒரு முறை − போட்டுக் கண்டுபிடியுங்கள்.',
        },
        solution: {
          en: 'a = {a}, b = {b}, c = {c}\nb² − 4ac = {disc}\nx = ({nb} ± √{D}) / {ta}\n({nb} − {s}) / {ta} = {r1}\n({nb} + {s}) / {ta} = {r2}',
        },
        mistakes: flipSigns,
      },
    ],
  },
];
