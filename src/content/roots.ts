import { frac, show, type Rational } from '../lib/rational';
import type { Rng } from '../lib/rng';
import type { L, Skill, Vars } from './types';

/** Warm-up for quadratics: √18 = 3√2. */

const R = (x: number) => frac(x);
const n = (v: Vars, k: string) => Number(v[k]);
const showRoot = (a: Rational[]) => `${show(a[0])}√${show(a[1])}`;

/** √(k²m) = k√m, where no square number is left inside m. */
function root(r: Rng, lo: number, hi: number) {
  const k = r.int(lo, hi);
  const m = r.pick([2, 3, 5, 6, 7]);
  return { k, m, vars: { N: k * k * m, sq: k * k, k, m } as Vars, answer: [R(k), R(m)] };
}

/** Forgetting to take the root of the square number, mixing up the two numbers, or a times-table slip. */
const slips = (v: Vars) => [
  [R(n(v, 'sq')), R(n(v, 'm'))],
  [R(n(v, 'm')), R(n(v, 'k'))],
  [R(n(v, 'k') + 1), R(n(v, 'm'))],
  [R(n(v, 'k')), R(n(v, 'm') + 1)],
];

const FIND_KM: L = {
  en: 'Simplify. Find k and m, with m as small as possible:\n√{N} = k√m',
  es: 'Simplifica. Halla k y m, con m lo más pequeño posible:\n√{N} = k√m',
  ta: 'சுருக்குங்கள். k, m-ஐக் கண்டுபிடியுங்கள். m முடிந்தவரை சிறியதாக இருக்க வேண்டும்:\n√{N} = k√m',
};
const STEPS: L = { en: '{N} = {sq} × {m}\n√{N} = √{sq} × √{m}\n√{sq} = {k}\n√{N} = {k}√{m}' };

export const rootsSkill = (unit: L): Skill => ({
  id: 'simplify-roots',
  unit,
  title: { en: 'Warm-up: simplifying square roots', es: 'Calentamiento: simplificar raíces cuadradas', ta: 'முன்பயிற்சி: வர்க்கமூலங்களைச் சுருக்குதல்' },
  summary: {
    en: 'Turn √18 into 3√2.',
    es: 'Convertir √18 en 3√2.',
    ta: '√18 என்பதை 3√2 என்று எழுதுவது.',
  },
  prereqs: [],
  lesson: {
    body: {
      en: 'Perfect squares are 4, 9, 16, 25, 36, 49, 64, 81, 100. Their square roots are whole numbers: √9 = 3. Most square roots are not whole, but you can often make them simpler. Find the biggest perfect square that divides the number. Split the root into two parts, then take the square root of the perfect square and write it in front. 3√2 means 3 × √2.',
      es: 'Los cuadrados perfectos son 4, 9, 16, 25, 36, 49, 64, 81, 100. Sus raíces cuadradas son números enteros: √9 = 3. La mayoría de las raíces no son enteras, pero muchas se pueden simplificar. Busca el cuadrado perfecto más grande que divide al número. Separa la raíz en dos partes, saca la raíz del cuadrado perfecto y escríbela delante. 3√2 significa 3 × √2.',
      ta: '4, 9, 16, 25, 36, 49, 64, 81, 100 ஆகியவை முழு வர்க்கங்கள். அவற்றின் வர்க்கமூலங்கள் முழு எண்கள்: √9 = 3. பெரும்பாலான வர்க்கமூலங்கள் முழு எண்ணாக வராது. ஆனால் பலவற்றைச் சுருக்கலாம். அந்த எண்ணை மீதி இல்லாமல் வகுக்கும் மிகப் பெரிய முழு வர்க்கத்தைக் கண்டுபிடியுங்கள். √-ஐ இரண்டாகப் பிரியுங்கள். முழு வர்க்கத்தின் வர்க்கமூலத்தை முன்னால் எழுதுங்கள். 3√2 என்றால் 3 × √2.',
    },
    example: {
      en: 'Simplify: √18 = k√m\n9 goes into 18: 18 = 9 × 2\nSplit it: √18 = √9 × √2\n√9 is 3: √18 = 3√2\nAnother one: √72 = √36 × √2 = 6√2',
      es: 'Simplifica: √18 = k√m\n9 divide a 18: 18 = 9 × 2\nSepara: √18 = √9 × √2\n√9 es 3: √18 = 3√2\nOtro ejemplo: √72 = √36 × √2 = 6√2',
      ta: 'சுருக்குங்கள்: √18 = k√m\n18-ஐ 9 வகுக்கும்: 18 = 9 × 2\nபிரியுங்கள்: √18 = √9 × √2\n√9 என்பது 3: √18 = 3√2\nஇன்னொன்று: √72 = √36 × √2 = 6√2',
    },
  },
  teacherNotes: [
    'An optional warm-up. It does not lock any other topic. It helps most with the quadratic formula.',
    'Common mistake: writing the perfect square in front, not its root (√18 = 9√2).',
    'Common mistake: stopping early. √72 = 3√8 is true, but √8 can still be simplified, so the answer is 6√2.',
    'Common mistake: splitting over addition. √(9 + 16) is √25 = 5, not 3 + 4.',
  ],
  templates: [
    {
      id: 'roots-basic',
      fields: ['k'],
      gen(r) {
        const q = root(r, 2, 6);
        return { vars: q.vars, answer: R(q.k) };
      },
      prompt: {
        en: '{N} = {sq} × {m}. Use this to simplify. Find k:\n√{N} = k√{m}',
        es: '{N} = {sq} × {m}. Úsalo para simplificar. Halla k:\n√{N} = k√{m}',
        ta: '{N} = {sq} × {m}. இதை வைத்துச் சுருக்குங்கள். k-ஐக் கண்டுபிடியுங்கள்:\n√{N} = k√{m}',
      },
      hint: {
        en: '√{N} = √{sq} × √{m}. Which number times itself is {sq}?',
        es: '√{N} = √{sq} × √{m}. ¿Qué número multiplicado por sí mismo da {sq}?',
        ta: '√{N} = √{sq} × √{m}. எந்த எண்ணை அதாலேயே பெருக்கினால் {sq} வரும்?',
      },
      solution: { en: '√{N} = √{sq} × √{m}\n√{sq} = {k}\n√{N} = {k}√{m}' },
      mistakes: (v) => [[R(n(v, 'sq'))], [R(n(v, 'm'))], [R(n(v, 'k') + 1)]],
    },
    {
      id: 'roots-simplify',
      fields: ['k', 'm'],
      display: showRoot,
      gen: (r) => root(r, 2, 5),
      prompt: FIND_KM,
      hint: {
        en: 'Which perfect square (4, 9, 16, 25) divides {N}? Use the biggest one that works.',
        es: '¿Qué cuadrado perfecto (4, 9, 16, 25) divide a {N}? Usa el más grande que funcione.',
        ta: '{N}-ஐ எந்த முழு வர்க்கம் (4, 9, 16, 25) மீதி இல்லாமல் வகுக்கும்? அதில் மிகப் பெரியதை எடுங்கள்.',
      },
      solution: STEPS,
      mistakes: slips,
    },
    {
      id: 'roots-square-garden',
      fields: ['k', 'm'],
      display: showRoot,
      gen: (r) => root(r, 2, 6),
      prompt: {
        en: 'A square garden has an area of {N} square metres, so each side is √{N} metres. Simplify it. Find k and m, with m as small as possible:\n√{N} = k√m',
        es: 'Un jardín cuadrado tiene un área de {N} metros cuadrados, así que cada lado mide √{N} metros. Simplifica. Halla k y m, con m lo más pequeño posible:\n√{N} = k√m',
        ta: 'ஒரு சதுரத் தோட்டத்தின் பரப்பளவு {N} சதுர மீட்டர். அதனால் ஒவ்வொரு பக்கமும் √{N} மீட்டர். இதைச் சுருக்குங்கள். k, m-ஐக் கண்டுபிடியுங்கள். m முடிந்தவரை சிறியதாக இருக்க வேண்டும்:\n√{N} = k√m',
      },
      hint: {
        en: 'Find the biggest perfect square that divides {N}. Here it is {sq}.',
        es: 'Busca el cuadrado perfecto más grande que divide a {N}. Aquí es {sq}.',
        ta: '{N}-ஐ மீதி இல்லாமல் வகுக்கும் மிகப் பெரிய முழு வர்க்கத்தைக் கண்டுபிடியுங்கள். இங்கே அது {sq}.',
      },
      solution: STEPS,
      mistakes: slips,
    },
    {
      id: 'roots-big',
      fields: ['k', 'm'],
      display: showRoot,
      gen: (r) => root(r, 6, 10),
      prompt: FIND_KM,
      hint: {
        en: 'Try the big perfect squares first: 100, 81, 64, 49, 36. If you used a smaller one, check whether you can simplify again.',
        es: 'Prueba primero los cuadrados perfectos grandes: 100, 81, 64, 49, 36. Si usaste uno más pequeño, mira si puedes simplificar otra vez.',
        ta: 'பெரிய முழு வர்க்கங்களை முதலில் முயற்சி செய்யுங்கள்: 100, 81, 64, 49, 36. சிறியதை எடுத்திருந்தால், இன்னும் சுருக்க முடியுமா என்று பாருங்கள்.',
      },
      solution: STEPS,
      mistakes: slips,
    },
    {
      id: 'roots-times',
      fields: ['k', 'm'],
      display: showRoot,
      gen(r) {
        const q = root(r, 2, 4);
        const t = r.int(2, 5);
        return { vars: { ...q.vars, t, k1: q.k, k: t * q.k, sq: t * q.k * q.k }, answer: [R(t * q.k), R(q.m)] };
      },
      prompt: {
        en: 'Simplify. Find k and m, with m as small as possible:\n{t}√{N} = k√m',
        es: 'Simplifica. Halla k y m, con m lo más pequeño posible:\n{t}√{N} = k√m',
        ta: 'சுருக்குங்கள். k, m-ஐக் கண்டுபிடியுங்கள். m முடிந்தவரை சிறியதாக இருக்க வேண்டும்:\n{t}√{N} = k√m',
      },
      hint: {
        en: 'Simplify √{N} first. Then multiply the number that comes out by the {t} already in front.',
        es: 'Simplifica primero √{N}. Luego multiplica el número que sale por el {t} que ya está delante.',
        ta: 'முதலில் √{N}-ஐச் சுருக்குங்கள். வெளியே வரும் எண்ணை, முன்னால் ஏற்கனவே இருக்கும் {t}-ஆல் பெருக்குங்கள்.',
      },
      solution: { en: '√{N} = {k1}√{m}\n{t}√{N} = {t} × {k1}√{m}\n{t}√{N} = {k}√{m}' },
      mistakes: (v) => [[R(n(v, 'k1') + n(v, 't')), R(n(v, 'm'))], [R(n(v, 'k1')), R(n(v, 'm'))], ...slips(v)],
    },
    {
      id: 'roots-formula',
      fields: ['p', 'm'],
      display: (a) => `${show(a[0])} ± √${show(a[1])}`,
      gen(r) {
        const p = r.int(1, 9);
        const m = r.pick([2, 3, 5, 6, 7]);
        return { vars: { p, m, top: 2 * p, N: 4 * m }, answer: [R(p), R(m)] };
      },
      prompt: {
        en: 'You will see answers like this in the quadratic formula. Simplify. Find p and m:\n({top} ± √{N}) / 2 = p ± √m',
        es: 'Verás respuestas así en la fórmula cuadrática. Simplifica. Halla p y m:\n({top} ± √{N}) / 2 = p ± √m',
        ta: 'இருபடிச் சூத்திரத்தில் இப்படிப்பட்ட விடைகள் வரும். சுருக்குங்கள். p, m-ஐக் கண்டுபிடியுங்கள்:\n({top} ± √{N}) / 2 = p ± √m',
      },
      hint: {
        en: 'First √{N} = 2√{m}. Then divide both parts of the top by 2.',
        es: 'Primero √{N} = 2√{m}. Luego divide entre 2 las dos partes de arriba.',
        ta: 'முதலில் √{N} = 2√{m}. பிறகு மேலே உள்ள இரண்டையும் 2-ஆல் வகுங்கள்.',
      },
      solution: { en: '√{N} = √4 × √{m} = 2√{m}\n({top} ± 2√{m}) / 2 = {p} ± √{m}' },
      mistakes: (v) => [
        [R(n(v, 'top')), R(n(v, 'm'))],
        [R(n(v, 'p')), R(2 * n(v, 'm'))],
        [R(n(v, 'p')), R(n(v, 'N'))],
      ],
    },
  ],
});
