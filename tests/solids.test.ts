import { describe, expect, it } from 'vitest';
import { asList, makeChoices } from '../src/content';
import { solidSkills } from '../src/content/solids';
import { seededRng } from '../src/lib/rng';

const templates = solidSkills.flatMap((s) => s.templates);
const { PI } = Math;
const heron = (a: number, b: number, c: number) => {
  const s = (a + b + c) / 2;
  return Math.sqrt(s * (s - a) * (s - b) * (s - c));
};

/**
 * The right answer worked out only from the numbers in the question's wording, in the order they appear.
 * Answers written as kπ are compared after multiplying back by π.
 */
const checks: Record<string, (x: number[], a: number) => [number, number]> = {
  'cube-basic': ([s], a) => [a, s ** 3],
  'cube-surface': ([s], a) => [a, 6 * s ** 2],
  'cube-gift': ([s], a) => [a, 6 * s ** 2],
  'cube-tank': ([s], a) => [a, 1000 * s ** 3],
  'cube-side-volume': ([V], a) => [a ** 3, V],
  'cube-side-surface': ([S], a) => [6 * a ** 2, S],
  'sphere-basic': ([r], a) => [a * PI, 4 * PI * r ** 2],
  'sphere-volume': ([r], a) => [a * PI, (4 / 3) * PI * r ** 3],
  'sphere-ball': ([r], a) => [a, (4 * 22 * r ** 2) / 7],
  'sphere-diameter': ([d], a) => [a * PI, (PI * d ** 3) / 6],
  'sphere-radius': ([k], a) => [4 * PI * a ** 2, k * PI],
  'sphere-fraction': ([r], a) => [a * PI, (4 / 3) * PI * r ** 3],
  'box-basic': ([l, w, h], a) => [a, l * w * h],
  'box-surface': ([l, w, h], a) => [a, 2 * l * w + 2 * l * h + 2 * w * h],
  'box-tank': ([l, w, h], a) => [a, (l * w * h) / 1000],
  'box-height': ([V, l, w], a) => [l * w * a, V],
  'box-walls': ([l, w, h], a) => [a, 2 * l * h + 2 * w * h],
  'cylinder-basic': ([r, h], a) => [a * PI, PI * r ** 2 * h],
  'cylinder-label': ([r, h], a) => [a * PI, 2 * PI * r * h],
  'cylinder-surface': ([r, h], a) => [a * PI, 2 * PI * r * (r + h)],
  'cylinder-drum': ([r, h], a) => [a, (22 / 7) * r ** 2 * h],
  'cylinder-height': ([k, r], a) => [PI * r ** 2 * a, k * PI],
  'prism-basic': ([B, h], a) => [a, B * h],
  'prism-volume': ([b, t, h], a) => [a, 0.5 * b * t * h],
  'prism-tent': ([b, t, h], a) => [a, 0.5 * b * t * h],
  'prism-height': ([V, B], a) => [a * B, V],
  'prism-surface': ([a1, b, c, , , h], a) => [a, 2 * heron(a1, b, c) + (a1 + b + c) * h],
  'pyramid-basic': ([B, h], a) => [a, (B * h) / 3],
  'pyramid-prism': ([P], a) => [a, P / 3],
  'pyramid-volume': ([b, t, h], a) => [a, (0.5 * b * t * h) / 3],
  'pyramid-height': ([V, B], a) => [(B * a) / 3, V],
  'pyramid-surface': ([B, , b, s], a) => [a, B + 1.5 * b * s],
};

describe('surface area and volume', () => {
  it('has a check for every question type', () => {
    expect(templates.map((t) => t.id).sort()).toEqual(Object.keys(checks).sort());
  });

  for (const t of templates) {
    it(`${t.id}: answer, picture and choices are right`, () => {
      const rng = seededRng(t.id.length * 131);
      for (let i = 0; i < 300; i++) {
        const { vars, answer } = t.gen(rng);
        const text = t.prompt.en.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k]));
        const nums = [...text.matchAll(/\d+/g)].map((m) => Number(m[0]));
        const list = asList(answer);
        const [got, want] = checks[t.id](nums, list[0].n / list[0].d);
        expect(got, text).toBeCloseTo(want, 6);
        expect(want, text).toBeGreaterThan(0);

        // Every number on the picture must be one the question states.
        for (const label of Object.values(t.figure!(vars).labels)) if (label !== '?') expect(nums, text).toContain(label);

        const { choices } = makeChoices({ skillId: '', template: t, vars, answer: list }, rng);
        expect(new Set(choices).size).toBe(4);
        expect(choices.join(), text).not.toMatch(/−/);
      }
    });
  }

  it('uses a base area that fits an equilateral triangle in pyramid-surface', () => {
    const t = templates.find((x) => x.id === 'pyramid-surface')!;
    const rng = seededRng(5);
    for (let i = 0; i < 100; i++) {
      const { vars } = t.gen(rng);
      expect(Math.round((Math.sqrt(3) / 4) * Number(vars.b) ** 2)).toBe(vars.B);
    }
  });
});
