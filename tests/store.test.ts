import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import test, { after, beforeEach } from "node:test";
import { parse, serialize, type Rec } from "../src/lib/record.ts";
import { server, state, text } from "./fake-github.ts";

await new Promise<void>((ok) => { server.listen(0, "127.0.0.1", ok); });
process.env.NEXT_PUBLIC_GITHUB_API = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
after(() => { server.close(); });

// A small browser: storage that can fill up, and listeners that are never called.
const disk = new Map<string, string>();
let full = false;
const localStorage = {
  getItem: (k: string) => disk.get(k) ?? null, removeItem: (k: string) => { disk.delete(k); },
  setItem: (k: string, v: string) => { if (full) throw new Error("full"); disk.set(k, v); },
};
Object.defineProperty(globalThis, "localStorage", { value: localStorage, configurable: true });
Object.assign(globalThis, { document: { addEventListener() {}, hidden: false }, addEventListener() {} });

const KEY = "search-expert-roadmap:record", cfg = { repo: "me/progress", token: "good" };
let n = 0;
type Store = typeof import("../src/lib/store.ts");
const open = async (): Promise<Store> => { const s: Store = await import(`../src/lib/store.ts?${++n}`); s.subscribe(() => {}); return s; };
const note = (s: Store) => s.current().view.days.d01?.note;
const file = (text: string, at: string): string => serialize({ "d01/note": { v: text, at } } as Rec);
beforeEach(() => { disk.clear(); full = false; Object.assign(state, { file: null, commits: 0, private: true, canWrite: true, down: 0, conflictOnce: null, big: false, dropOnce: false }); });

test("a saved note is there after a reload", async () => {
  (await open()).save("d01/note", "hello");
  assert.equal(note(await open()), "hello");
});

test("restoring a backup never removes note text", async () => {
  const s = await open(); s.save("d01/note", "long note written here");
  s.restore(file("newer note from the file", "2999-01-01T00:00:00.000Z"));
  assert(note(s).includes("long note written here") && note(s).includes("newer note from the file"));
  const t = await open(), now = note(t);
  t.restore(file("stale text", "2020-01-01T00:00:00.000Z")); assert.equal(note(t), now, "an old backup adds nothing to a newer note");
});

test("a full browser stays visible, even when GitHub answers", async () => {
  const s = await open(); await s.connect(cfg);
  full = true; s.save("d01/note", "only in memory"); await s.sync();
  assert.equal(s.current().status.kind, "unsaved"); assert(text().includes("only in memory"));
  state.down = 503; await s.sync(); assert.equal(s.current().status.kind, "unsaved");
  state.down = 0; full = false; s.save("d01/task/1", true); await s.sync(); assert.equal(s.current().status.kind, "synced");
  s.disconnect();
});

test("it says saved only when every edit has been sent", async () => {
  const s = await open(); await s.connect(cfg);
  s.save("d01/note", "one"); state.conflictOnce = () => s.save("d01/note", "one two");
  await s.sync(); assert.equal(s.current().status.kind, "saving");
  await s.sync(); assert.equal(s.current().status.kind, "synced"); assert.equal(parse(text())["d01/note"].v, "one two");
  s.disconnect();
});

test("editing while connecting isn't mistaken for a second device", async () => {
  const s = await open(); s.save("d01/note", "draft");
  state.conflictOnce = () => s.save("d01/note", "draft with typo");
  await s.connect(cfg); s.save("d01/note", "final"); await s.sync();
  assert.equal(note(s), "final"); s.disconnect();
});

test("removed text stays removed when GitHub's answer got lost", async () => {
  const s = await open(); await s.connect(cfg);
  s.save("d01/note", "text I will remove"); state.dropOnce = true; await s.sync();
  assert.equal(s.current().status.kind, "waiting"); assert(text().includes("text I will remove"));
  s.save("d01/note", "clean"); await s.sync();
  assert.equal(note(s), "clean"); assert.equal(parse(text())["d01/note"].v, "clean"); s.disconnect();
});

test("a damaged record is set aside, reported, and comes back from GitHub", async () => {
  const s = await open(); s.save("d01/note", "safe"); await s.connect(cfg); s.disconnect();
  for (const bad of ["{oops", "{again"]) { disk.set(KEY, bad); assert.equal((await open()).current().status.kind, "stopped"); await new Promise((ok) => setTimeout(ok, 3)); }
  assert.deepEqual([...disk].filter(([k]) => k.includes("unreadable")).map(([, v]) => v), ["{oops", "{again"]);
  const t = await open(); await t.connect(cfg); assert.equal(note(t), "safe"); t.disconnect();
});

test("damaged settings don't stop the record from opening", async () => {
  (await open()).save("d01/note", "here"); disk.set("search-expert-roadmap:github", "{x"); disk.set("search-expert-roadmap:base", "{x");
  const s = await open(); assert.equal(note(s), "here"); await s.connect(cfg); assert.equal(s.current().status.kind, "synced"); s.disconnect();
});

test("a value the record can't hold is refused, not saved", async () => {
  const s = await open(); s.save("start", "2026-12-23"); s.save("start", "12026-12-23");
  assert.equal(s.current().view.start, "2026-12-23"); assert.equal((await open()).current().view.start, "2026-12-23");
});

test("restoring a backup brings back a note that was emptied", async () => {
  const s = await open(); s.save("d01/note", "worth keeping"); const backup = disk.get(KEY)!;
  s.save("d01/note", ""); s.restore(backup); assert.equal(note(s), "worth keeping");
});

test("a damaged record is still mentioned after GitHub answers", async () => {
  const s = await open(); s.save("d01/note", "safe"); await s.connect(cfg); s.disconnect();
  disk.set(KEY, "{oops"); const t = await open(); await t.connect(cfg);
  assert.match(t.current().status.text, /damaged/); t.disconnect();
});

test("a damaged record is never written over when it can't be set aside", async () => {
  disk.set(KEY, "{oops"); full = true; const s = await open(); full = false;
  const set = localStorage.setItem;
  localStorage.setItem = (k, v) => { if (k.includes("unreadable")) throw new Error("full"); set(k, v); };
  s.save("d01/note", "new"); localStorage.setItem = set;
  assert.equal(disk.get(KEY), "{oops"); assert.equal(s.current().status.kind, "unsaved"); assert.equal(note(s), "new");
});
