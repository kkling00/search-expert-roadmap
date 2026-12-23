import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { DIAGRAMS } from "../src/content/diagrams.ts";
import { LESSONS, SHORT } from "../src/content/index.ts";
import { FORECAST, STATE } from "../src/content/outlook.ts";
import { SOURCES } from "../src/content/sources.ts";
import { TERMS } from "../src/content/terms.ts";
import { rich } from "../src/lib/rich.ts";
import { BASE } from "../src/lib/site.ts";

const all = JSON.stringify([LESSONS, DIAGRAMS, FORECAST, STATE, TERMS]);
const cited = new Set([...all.matchAll(/\[\[(\w+)\]\]/g)].map((m) => m[1]).concat(STATE.timeline.map((t) => t[2])));

test("30 complete lessons in order", () => {
  assert.deepEqual(LESSONS.map((l) => l.id), Array.from({ length: 30 }, (_, i) => `d${String(i + 1).padStart(2, "0")}`));
  assert.equal(SHORT.length, 30);
  for (const l of LESSONS) {
    assert(l.title && l.covers && l.goal && l.save && l.right[1] && l.wrong[1], l.id);
    assert(l.tasks.length >= 3 && l.quiz.length >= 4 && l.read.length >= 2, l.id);
    assert.match(l.body, /\{\{\w+\}\}/, `${l.id} has no diagram`);
    assert([l.right, l.wrong].some((c) => c[1].includes("[[")), `${l.id} has no documented example`);
    for (const [q, o, why] of l.quiz) { assert.equal(new Set(o).size, 4, q); assert(why, q); }
  }
});

test("the right answer can't be guessed from its length", () => {
  const all = LESSONS.flatMap((l) => l.quiz), longest = all.filter(([, o]) => o.slice(1).every((x) => x.length < o[0].length)).length;
  assert(longest / all.length < 0.35, `longest in ${longest} of ${all.length}`);
});

test("saved ticks and answers keep pointing at the same item", () => {
  // Progress is stored by position. Add new tasks and questions at the end, and never reorder or remove one.
  const locked: Record<string, [string[], string[]]> = JSON.parse(readFileSync(new URL("locked.json", import.meta.url), "utf8"));
  const start = (s: string) => s.replace(/<[^>]+>/g, "").slice(0, 24);
  for (const l of LESSONS) {
    assert.deepEqual(l.tasks.slice(0, locked[l.id][0].length).map(start), locked[l.id][0], `${l.id} tasks moved`);
    assert.deepEqual(l.quiz.slice(0, locked[l.id][1].length).map((q) => start(q[0])), locked[l.id][1], `${l.id} questions moved`);
  }
});

test("every citation, reading and diagram exists", () => {
  for (const c of cited) { assert(SOURCES[c], `unknown source ${c}`); assert.equal(SOURCES[c][5], 1, `${c} is cited but marked as suggested reading`); }
  const used = new Set([...cited, ...LESSONS.flatMap((l) => l.read)]);
  assert.deepEqual(Object.keys(SOURCES).filter((k) => !used.has(k)), [], "unused sources");
  assert.deepEqual([...used].filter((k) => !SOURCES[k]), []);
  const drawn = new Set([...all.matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]));
  assert.deepEqual([...drawn].sort(), Object.keys(DIAGRAMS).sort());
});

test("forecasts say how they could be wrong, most likely first", () => {
  FORECAST.forEach((f, i) => { assert(f.p > 0 && f.p < 100 && f.wrong && f.against && f.act); assert(!i || f.p <= FORECAST[i - 1].p); });
});

test("links inside lessons work under the site's own path", () => {
  assert.equal(rich('<a href="/forecast/">x</a>'), `<a href="${BASE}/forecast/">x</a>`);
  for (const l of LESSONS) assert.doesNotMatch(rich(l.body + l.right[1] + l.wrong[1]), /\[\[|\{\{|href="#|undefined/);
});

test("no local paths or email addresses are in the published text", () => {
  assert.doesNotMatch(all, /\/Users\/|[\w.]+@[\w-]+\.\w+/);
});
