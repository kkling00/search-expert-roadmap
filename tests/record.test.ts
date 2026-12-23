import assert from "node:assert/strict";
import test from "node:test";
import { LESSONS } from "../src/content/index.ts";
import * as g from "../src/lib/logic.ts";
import { baseOf, merge, parse, same, serialize, stamp, view, type Rec } from "../src/lib/record.ts";

const T = Date.parse("2026-12-23T10:00:00Z");
const set = (r: Rec, k: string, v: unknown, min: number) => stamp(r, k, v, T + min * 60_000);

test("the newest change wins, including an untick", () => {
  const a = set({}, "d01/task/1", true, 0), b = set(a, "d01/task/1", false, 5);
  assert.equal(merge(a, b)["d01/task/1"].v, false);
  assert.equal(merge(b, a)["d01/task/1"].v, false);
  assert.equal(view(b).days.d01.tasks["1"], undefined);
});

test("two devices changing different things keep everything", () => {
  const a = set(set({}, "d01/task/1", true, 0), "d01/quiz/a", { score: 1, total: 4, a: { d01q1: 1 } }, 1);
  const b = set(set({}, "d01/task/2", true, 0), "d01/quiz/b", { score: 2, total: 4, a: { d01q1: 0 } }, 2);
  assert(same(merge(a, b), merge(b, a)));
  const d = view(merge(a, b)).days.d01;
  assert.equal(g.count(d.tasks), 2); assert.deepEqual(d.quiz.map((q) => q.score), [1, 2]);
});

test("an empty device never erases saved progress", () => {
  const saved = set({}, "d01/note", "hello", 0);
  assert(same(merge({}, saved, {}), saved)); assert(same(merge(saved, {}, baseOf(saved)), saved));
});

test("a note written on two devices since the last sync keeps both texts", () => {
  const start = set({}, "d01/note", "one", 0), base = baseOf(start);
  const here = set(start, "d01/note", "one, from the phone", 5), there = set(start, "d01/note", "one, from the laptop", 9);
  const text = merge(here, there, base)["d01/note"].v as string;
  assert(text.includes("phone") && text.includes("laptop"));
  assert.equal(merge(start, there, base)["d01/note"].v, "one, from the laptop", "a normal update isn't a conflict");
  assert.equal(merge(here, start, base)["d01/note"].v, "one, from the phone");
});

test("a slow clock can't undo a newer edit", () => {
  const ahead = set({}, "d01/note", "old", 600), now = stamp(ahead, "d01/note", "new", T);
  assert.equal(merge(now, ahead)["d01/note"].v, "new");
});

test("a saved file survives a round trip, and junk is refused", () => {
  const r = set(set({}, "start", "2026-12-23", 0), "d30/note", "naïve 日本語 😀", 1);
  assert(same(parse(serialize(r)), r));
  for (const bad of ["", "[]", "{}", '{"version":1}', '{"version":2,"fields":{}}']) assert.throws(() => parse(bad));
  const at = "2026-12-23T10:00:00.000Z";
  for (const [k, f] of Object.entries({ "d01/done": { v: "yes", at }, "x/y": { v: 1, at }, start: { v: "soon", at }, "d02/done": { v: true, at: "today" }, "log/1": { v: { what: 1 }, at }, ["__proto__"]: { v: true, at } }))
    assert.throws(() => parse(JSON.stringify({ version: 1, fields: { "d01/note": { v: "ok", at }, [k]: f } })), /damaged entry/, k);
});

test("review days bring back only questions still wrong", () => {
  const wrong = { score: 0, total: 1, a: { d01q1: 0, d01q2: 1, d08q1: 0 } };
  const v = view(set({}, "d01/quiz/a", wrong, 0)), bank = (n: number) => g.bankFor(LESSONS[n - 1], LESSONS);
  assert.deepEqual(g.missed(bank(7), v.days).map((q) => q.id), ["d01q1"]);
  assert.deepEqual(g.missed(bank(30), v.days).map((q) => q.id), ["d01q1", "d08q1"]);
  assert.deepEqual(bank(8), []);
  const later = view(set(set({}, "d01/quiz/a", wrong, 0), "d07/quiz/b", { score: 1, total: 1, a: { d01q1: 1 } }, 5));
  assert.deepEqual(g.missed(bank(7), later.days), []);
  const retried = view(set(set({}, "d01/quiz/a", wrong, 0), "d01/quiz/b", { score: 1, total: 1, a: { d01q1: 1 } }, 5));
  assert.deepEqual(g.missed(bank(7), retried.days).map((q) => q.id), ["d01q1"], "a same-day retry must not clear a miss");
  const again = view(set(set({}, "d07/quiz/a", wrong, 0), "d07/quiz/b", { score: 1, total: 1, a: { d01q1: 1 } }, 5));
  assert.deepEqual(g.missed(bank(14), again.days).map((q) => q.id), ["d01q1", "d08q1"], "nor may a retry on a review day");
  const back = g.comeback("d14", bank(14), v.days);
  assert.equal(back[0].id, "d01q1"); assert.equal(new Set(back.map((q) => q.id)).size, back.length);
  assert(back.filter((q) => q.day <= 7).length >= 6); assert.equal(g.comeback("d07", bank(7), {}).length, 0);
});

test("dates, shuffling and the readable copy", () => {
  assert.equal(g.calendarDay("2026-12-23", "2026-12-23"), 1); assert.equal(g.calendarDay("2026-12-31", "2027-01-02"), 3); assert.equal(g.addDays("2026-12-23", 29), "2027-01-21");
  assert.deepEqual(g.shuffled(4, "a"), g.shuffled(4, "a")); assert.deepEqual([...g.shuffled(4, "b")].sort(), [0, 1, 2, 3]);
  const first = LESSONS.flatMap(g.questionsOf).map((q) => g.shuffled(4, `${q.id}-0`).indexOf(0));
  for (const place of [0, 1, 2, 3]) assert(first.filter((p) => p === place).length > first.length * 0.15, "correct answers must be spread over all four places");
  const v = view(set(set(set({}, "d01/note", "hello", 0), "d01/task/1", true, 1), "log/a", { what: "video", url: "" }, 2));
  const md = g.markdown(LESSONS.map(g.outlineOf), v, "2026-12-23");
  assert(md.includes("hello") && md.includes("video") && md.includes("Task done"));
});
