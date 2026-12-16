import { describe, expect, it } from 'vitest';
import { asList } from '../src/content';
import { quadraticSkills } from '../src/content/quadratics';
import { answerMatches } from '../src/lib/rational';
import { seededRng } from '../src/lib/rng';

/** Works out an expression exactly as the learner sees it, like "2x² − 5x − 3" or "(x + p)(x + q)". */
function evaluate(expr: string, vars: Record<string, number>): number {
  const js = expr
    .replace(/−/g, '-')
    .replace(/([\d)a-z²])(?=[a-z(])/g, '$1*')
    .replace(/([a-z])²/g, '($1*$1)');
  return new Function(...Object.keys(vars), `return ${js};`)(...Object.values(vars)) as number;
}

const templates = quadraticSkills.flatMap((s) => s.templates);

/** Runs a check on many generated questions, with the question's text and its equation line. */
function each(id: string, check: (text: string, math: string, answer: number[]) => void) {
  const t = templates.find((x) => x.id === id)!;
  const rng = seededRng(id.length * 101);
  for (let i = 0; i < 400; i++) {
    const { vars, answer } = t.gen(rng);
    const text = t.prompt.en.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k]));
    const math = text.split('\n').find((l) => l.includes('=') && !/[a-z]{3}/.test(l)) ?? '';
    check(text, math, asList(answer).map((r) => r.n / r.d));
  }
}

describe('quadratics', () => {
  for (const id of ['basic', 'minus', 'mixed', 'squares', 'common', 'lead'].map((x) => `quad-factor-${x}`)) {
    it(`${id}: multiplying the factors gives back the quadratic`, () => {
      const [f1, f2] = templates.find((t) => t.id === id)!.fields!;
      each(id, (_, math, a) => {
        const [lhs, rhs] = math.split(' = ');
        for (const x of [-3, 1, 4, 10]) expect(evaluate(lhs, { x }), math).toBeCloseTo(evaluate(rhs, { x, [f1]: a[0], [f2]: a[1] }));
      });
    });
  }

  for (const id of ['solve-basic', 'solve-factor', 'solve-common', 'solve-zeros', 'solve-rearrange', 'formula-whole', 'formula-fraction', 'formula-decimal'].map((x) => `quad-${x}`)) {
    it(`${id}: two different answers, smallest first, and both solve it`, () => {
      each(id, (_, math, a) => {
        const [lhs, rhs] = math.startsWith('f(x)') ? [math.split(' = ')[1], '0'] : math.split(' = ');
        expect(a).toHaveLength(2);
        expect(a[0]).toBeLessThan(a[1]);
        for (const x of a) expect(Math.abs(evaluate(lhs, { x }) - evaluate(rhs, { x })), math).toBeLessThan(1e-4);
      });
    });
  }

  it('accepts the 2-place answers a student gets from the square root we give', () => {
    const t = templates.find((x) => x.id === 'quad-formula-decimal')!;
    const rng = seededRng(5);
    for (let i = 0; i < 400; i++) {
      const { vars, answer } = t.gen(rng);
      const minusB = Number(String(vars.nb).replace('−', '-'));
      const byHand = [minusB - Number(vars.s), minusB + Number(vars.s)].map((top) => (top / Number(vars.ta)).toFixed(2));
      asList(answer).forEach((a, k) => {
        expect(answerMatches(byHand[k], a)).toBe(true);
        expect(answerMatches(String(vars[`r${k + 1}`]), a)).toBe(true);
      });
    }
  });

  it('story answers are positive and fit the story', () => {
    each('quad-formula-ball', (_, math, [t]) => {
      expect(evaluate(math.split(' = ')[1], { t })).toBe(0);
      expect(t).toBeGreaterThan(0);
    });
    each('quad-solve-numbers', (text, _, [x]) => expect(x * (x + 1)).toBe(Number(/give (\d+)/.exec(text)![1])));
    each('quad-solve-garden', (text, _, [w]) => {
      expect(w * (w + Number(/is (\d+) m/.exec(text)![1]))).toBe(Number(/area is (\d+)/.exec(text)![1]));
    });
    each('quad-factor-area', (text, _, [q]) => {
      const [, poly, side] = /garden is (.+?)\. One side is (.+?)\./.exec(text)!;
      for (const x of [1, 5]) expect(evaluate(side, { x }) * (x + q)).toBe(evaluate(poly, { x }));
    });
  });

  it('simplified square roots are equal to the original and fully simplified', () => {
    const value = (side: string, vars: Record<string, number>) =>
      evaluate(side.replace(/√(\d+|m)/g, '($1)**0.5').replace('±', '+'), vars);
    for (const t of templates.filter((x) => x.id.startsWith('roots-'))) {
      each(t.id, (text, _, a) => {
        const [lhs, rhs] = text.split('\n')[1].split(' = ');
        const vars = Object.fromEntries(t.fields!.map((f, i) => [f, a[i]]));
        expect(value(lhs, {}), text).toBeCloseTo(value(rhs, vars), 9);
        if (a.length === 2) for (const sq of [4, 9, 16, 25]) expect(a[1] % sq, text).not.toBe(0);
      });
    }
  });

  it('the discriminant and the number of solutions are right', () => {
    const discriminant = (math: string) => {
      const f = (x: number) => evaluate(math.split(' = ')[0], { x });
      const c = f(0);
      const a = (f(1) + f(-1)) / 2 - c;
      const b = (f(1) - f(-1)) / 2;
      return b * b - 4 * a * c;
    };
    const last = (text: string) => text.split('\n')[1];
    each('quad-formula-basic', (text, _, [d]) => expect(d).toBe(discriminant(last(text))));
    each('quad-formula-count', (text, _, [k]) => expect(k).toBe(Math.sign(discriminant(last(text))) + 1));
  });
});
