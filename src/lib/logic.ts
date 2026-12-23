import { SOURCES } from "../content/sources.ts";
import type { Lesson, Question } from "../content/types.ts";
import type { DayRecord, View } from "./record.ts";

export const TOTAL = 30;
const pad = (n: number) => String(n).padStart(2, "0");
/** The calendar date where the reader is, so studying late at night still counts as today. */
export const ymd = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const addDays = (iso: string, n: number) => { const [y, m, d] = iso.split("-").map(Number); return ymd(new Date(y, m - 1, d + n)); };
export const calendarDay = (start: string, today: string) => Math.round((Date.parse(today) - Date.parse(start)) / 864e5) + 1;
export const nice = (v: string, year = true) =>
  new Date(/^\d{4}-\d\d-\d\d$/.test(v) ? `${v}T12:00` : v).toLocaleDateString("en-GB", { day: "numeric", month: "short", ...(year ? { year: "numeric" } : {}) });

export type Quizzed = { id: string; day: number; q: string; options: string[]; why: string };
export const questionsOf = (l: Lesson): Quizzed[] =>
  l.quiz.map(([q, options, why]: Question, i) => ({ id: `${l.id}q${i + 1}`, day: Number(l.id.slice(1)), q, options, why }));

/** Every earlier question, for a review day to draw from. */
export const bankFor = (lesson: Lesson, lessons: Lesson[]) => (lesson.review ? lessons.filter((l) => l.id < lesson.id).flatMap(questionsOf) : []);

/** A same-day retry only shows short-term memory, so a miss is cleared by a later review and nothing else. */
export function missed(bank: Quizzed[], days: Record<string, DayRecord>) {
  const verdict: Record<string, { at: string; ok: number; review: boolean }> = {};
  for (const [day, d] of Object.entries(days)) for (const t of d.quiz) for (const [id, ok] of Object.entries(t.a)) {
    const review = !id.startsWith(day), old = verdict[id];
    if (!old || (review !== old.review ? review : review ? t.at > old.at : t.at < old.at)) verdict[id] = { at: t.at, ok, review };
  }
  return bank.filter((q) => verdict[q.id] && !verdict[q.id].ok);
}

/** What a review day adds: every open miss, then six questions from at least a week ago. */
export function comeback(id: string, bank: Quizzed[], days: Record<string, DayRecord>) {
  const miss = missed(bank, days), old = bank.filter((q) => q.day <= Number(id.slice(1)) - 7 && !miss.includes(q));
  return [...miss, ...shuffled(old.length, id).slice(0, 6).map((i) => old[i])];
}

/** Same seed, same order. The server and the browser must draw the same page. */
export function shuffled(n: number, seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const out = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
    const j = (h >>> 0) % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export const best = (d?: DayRecord) => (d?.quiz.length ? Math.max(...d.quiz.map((t) => Math.round((t.score / t.total) * 100))) : null);
export const count = (o?: object) => Object.keys(o ?? {}).length;
export type DayState = "todo" | "going" | "done";
export const stateOf = (d?: DayRecord): DayState => (d?.doneAt ? "done" : d?.startedAt ? "going" : "todo");
export const plain = (html: string) => html.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");

/** The few lesson facts the record page needs, without sending every lesson to the browser. */
export type Outline = { id: string; day: number; title: string; tasks: string[]; read: string[] };
export const outlineOf = (l: Lesson): Outline => ({ id: l.id, day: Number(l.id.slice(1)), title: l.title, tasks: l.tasks.map(plain), read: l.read });

export function markdown(outline: Outline[], v: View, today: string) {
  const done = outline.filter((l) => v.days[l.id]?.doneAt).length;
  const out = ["# SEO, GEO and AEO study record", "", `Copied on ${nice(today)}. Started ${v.start ? nice(v.start) : "not set"}. Days done: ${done} of ${outline.length}.`];
  for (const l of outline) {
    const r = v.days[l.id];
    if (!r) continue;
    out.push("", `## Day ${l.day}: ${l.title}`, "", `- Started: ${r.startedAt ? nice(r.startedAt) : "no"}`, `- Finished: ${r.doneAt ? nice(r.doneAt) : "not yet"}`);
    l.tasks.forEach((t, i) => r.tasks[i + 1] && out.push(`- Task done ${nice(r.tasks[i + 1])}: ${t}`));
    l.read.forEach((id) => r.read[id] && out.push(`- Read ${nice(r.read[id])}: ${SOURCES[id][0]} (${SOURCES[id][2]})`));
    r.quiz.forEach((t) => out.push(`- Quiz ${nice(t.at)}: ${t.score} of ${t.total}`));
    if (r.note) out.push("", "Notes:", "", r.note);
  }
  if (v.log.length) out.push("", "## Other study", "", ...v.log.map((e) => `- ${nice(e.at)}: ${e.what}${e.url ? ` (${e.url})` : ""}`));
  return out.join("\n") + "\n";
}
