// The whole study record is one flat list of fields, each with the time it was last changed.
// Merging two copies is then simple: for every field, the newest change wins.
// Quiz attempts and log entries get a unique key each, so they are only ever added.

export type Field = { v: unknown; at: string };
export type Rec = Record<string, Field>;
export type Attempt = { id: string; at: string; score: number; total: number; a: Record<string, 0 | 1> };
export type LogEntry = { id: string; at: string; what: string; url: string };
export type DayRecord = {
  startedAt?: string; doneAt?: string; note: string;
  tasks: Record<string, string>; read: Record<string, string>; quiz: Attempt[];
};
export type View = { start?: string; days: Record<string, DayRecord>; log: LogEntry[] };

const isObject = (x: unknown): x is Record<string, unknown> => typeof x === "object" && x !== null && !Array.isArray(x);
const isTime = (x: unknown): x is string => typeof x === "string" && /^\d{4}-\d\d-\d\dT[\d:.]+Z$/.test(x) && !Number.isNaN(Date.parse(x));

export function validValue(key: string, v: unknown): boolean {
  if (key === "start") return typeof v === "string" && /^\d{4}-\d\d-\d\d$/.test(v) && !Number.isNaN(Date.parse(v));
  if (/^log\/[\w-]+$/.test(key)) return isObject(v) && typeof v.what === "string" && typeof v.url === "string";
  const day = key.match(/^d\d\d\/(.+)$/)?.[1];
  if (!day) return false;
  if (day === "note") return typeof v === "string";
  if (/^(started|done|task\/\d+|read\/\w+)$/.test(day)) return typeof v === "boolean";
  if (/^quiz\/[\w-]+$/.test(day)) return isObject(v) && Number.isFinite(v.score) && Number.isFinite(v.total) && isObject(v.a);
  return false;
}

/** Reads a saved copy. Throws on anything it doesn't understand, so that a later save can't quietly erase it. */
export function parse(text: string): Rec {
  let data: unknown;
  try { data = JSON.parse(text); } catch { throw new Error("This isn't a study record file."); }
  if (!isObject(data) || !isObject(data.fields)) throw new Error("This isn't a study record file.");
  if (data.version !== 1) throw new Error("This record was made by a newer version of the course. Reload the page and try again.");
  const out: Rec = {};
  for (const [k, f] of Object.entries(data.fields)) {
    if (!isObject(f) || !isTime(f.at) || !validValue(k, f.v)) throw new Error(`This study record has a damaged entry (${k.slice(0, 40)}), so it wasn't used.`);
    out[k] = { v: f.v, at: f.at };
  }
  return out;
}

export const serialize = (r: Rec) =>
  JSON.stringify({ version: 1, fields: Object.fromEntries(Object.keys(r).sort().map((k) => [k, r[k]])) }, null, 1) + "\n";

/** Sets one field. The time always moves forward, even if this device's clock runs behind another one. */
export function stamp(r: Rec, key: string, v: unknown, now = Date.now()): Rec {
  const old = r[key] ? Date.parse(r[key].at) : 0;
  return { ...r, [key]: { v, at: new Date(Math.max(now, old + 1)).toISOString() } };
}

const newer = (a: Field, b: Field) =>
  a.at !== b.at ? (a.at > b.at ? a : b) : JSON.stringify(a.v) >= JSON.stringify(b.v) ? a : b;

/** Times of every note at the last successful sync. They show which side changed since then. */
export type Base = Record<string, string>;
export const baseOf = (r: Rec): Base => Object.fromEntries(Object.entries(r).filter(([k]) => k.endsWith("/note")).map(([k, f]) => [k, f.at]));

/** With `base`, a note edited on two devices since the last sync keeps both texts instead of losing one. */
export function merge(local: Rec, remote: Rec, base?: Base, sent: Base = {}): Rec {
  const out: Rec = { ...local };
  for (const [k, r] of Object.entries(remote)) {
    const l = local[k];
    out[k] = l ? newer(l, r) : r;
    if (!l || !base || !k.endsWith("/note") || l.at === r.at || base[k] === l.at || base[k] === r.at || sent[k] === r.at) continue;
    const [last, first] = out[k] === l ? [String(l.v), String(r.v)] : [String(r.v), String(l.v)];
    if (!first.trim() || last.includes(first)) continue;
    out[k] = stamp(out, k, first.includes(last) ? first : `${last}\n\nAlso written on another device:\n${first}`)[k];
  }
  return out;
}

export const same = (a: Rec, b: Rec) => serialize(a) === serialize(b);

export const emptyDay = (): DayRecord => ({ note: "", tasks: {}, read: {}, quiz: [] });

/** Turns the flat list into the shape the pages use. */
export function view(r: Rec): View {
  const out: View = { days: {}, log: [] };
  for (const [key, { v, at }] of Object.entries(r)) {
    const [head, kind, id] = key.split("/");
    if (head === "start") out.start = v as string;
    else if (head === "log") out.log.push({ id: kind, at, ...(v as { what: string; url: string }) });
    else {
      const d = (out.days[head] ??= emptyDay());
      if (kind === "note") d.note = v as string;
      else if (kind === "started") d.startedAt = v ? at : undefined;
      else if (kind === "done") d.doneAt = v ? at : undefined;
      else if (kind === "quiz") d.quiz.push({ id, at, ...(v as Omit<Attempt, "id" | "at">) });
      else if (v) d[kind === "task" ? "tasks" : "read"][id] = at;
    }
  }
  for (const d of Object.values(out.days)) d.quiz.sort((a, b) => (a.at < b.at ? -1 : 1));
  out.log.sort((a, b) => (a.at < b.at ? 1 : -1));
  return out;
}
