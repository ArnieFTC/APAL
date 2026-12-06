import { describe, expect, it } from 'vitest';
import { asList, pathways } from '../src/content';
import { seededRng } from '../src/lib/rng';
const sevalaya = pathways['sevalaya-9'];

const langs = ['en', 'es', 'ta'] as const;

// Every placeholder in every language must be filled, and every answer must be a real number.
for (const pathway of Object.values(pathways)) {
  describe(pathway.id, () => {
    it('only lists prerequisites that exist', () => {
      const ids = new Set(pathway.skills.map((s) => s.id));
      for (const s of pathway.skills) for (const p of s.prereqs) expect(ids.has(p)).toBe(true);
    });

    for (const skill of pathway.skills) {
      for (const t of skill.templates) {
        it(`${t.id} generates valid questions`, () => {
          const rng = seededRng(t.id.length * 7919);
          for (let i = 0; i < 500; i++) {
            const { vars, answer } = t.gen(rng);
            const parts = asList(answer);
            expect(parts.length, `${t.id}: one answer per box`).toBe(t.fields?.length ?? 1);
            for (const part of parts) expect(Number.isFinite(part.n / part.d)).toBe(true);
            for (const v of Object.values(vars)) expect(String(v)).not.toMatch(/NaN|undefined|Infinity/);
            for (const text of [t.prompt, t.hint, t.solution]) {
              for (const lang of langs) {
                const s = (text[lang] ?? text.en).replace(/\{(\w+)\}/g, (_, k: string) => {
                  expect(vars, `${t.id}: missing {${k}}`).toHaveProperty(k);
                  return String(vars[k]);
                });
                expect(s).not.toMatch(/\{\w+\}/);
              }
            }
          }
        });
      }
    }
  });
}

describe('trisection points', () => {
  const skill = sevalaya.skills.find((s) => s.id === 'trisection')!;
  const val = (r: { n: number; d: number }) => r.n / r.d;
  const parse = (s: string) => s.replace(/[()]/g, '').split(',').map((t) => Number(t.trim().replace('−', '-')));

  it('splits AB into three equal parts', () => {
    for (const t of skill.templates) {
      for (let i = 0; i < 50; i++) {
        const { vars, answer } = t.gen(seededRng(i * 7 + 1));
        const a = (Array.isArray(answer) ? answer : [answer]).map(val);
        if (t.id === 'trisection-endpoint') {
          const [ax, ay] = parse(String(vars.A));
          const [px, py] = parse(String(vars.P));
          expect(px).toBeCloseTo(ax + (a[0] - ax) / 3);
          expect(py).toBeCloseTo(ay + (a[1] - ay) / 3);
          continue;
        }
        const [ax, ay] = parse(String(vars.A));
        const [bx, by] = parse(String(vars.B));
        const nearB = t.id === 'trisection-near-b';
        expect(a[0], t.id).toBeCloseTo(ax + ((nearB ? 2 : 1) * (bx - ax)) / 3);
        expect(a[1], t.id).toBeCloseTo(ay + ((nearB ? 2 : 1) * (by - ay)) / 3);
        if (a.length === 4) {
          expect(a[2]).toBeCloseTo(ax + (2 * (bx - ax)) / 3);
          expect(a[3]).toBeCloseTo(ay + (2 * (by - ay)) / 3);
        }
      }
    }
  });
});
