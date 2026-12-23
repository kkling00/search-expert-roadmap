import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import test, { after, beforeEach } from "node:test";
import { parse, serialize, stamp, type Base, type Rec } from "../src/lib/record.ts";
import { server, state, text } from "./fake-github.ts";

await new Promise<void>((ok) => { server.listen(0, "127.0.0.1", ok); });
process.env.NEXT_PUBLIC_GITHUB_API = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
const { checkRepo, syncOnce } = await import("../src/lib/github.ts");
after(() => { server.close(); });
beforeEach(() => Object.assign(state, { file: null, commits: 0, private: true, canWrite: true, down: 0, conflictOnce: null, big: false }));

const cfg = { repo: "me/progress", token: "good" };
class Device {
  rec: Rec = {}; base: Base = {};
  set(k: string, v: unknown) { this.rec = stamp(this.rec, k, v); return this; }
  async sync(c = cfg) { this.base = await syncOnce(c, () => this.rec, (r) => { this.rec = r; }, this.base); }
}
const put = (r: Rec) => { state.file = { content: Buffer.from(serialize(r)).toString("base64"), sha: `other${Math.random()}` }; };
const fails = (p: Promise<unknown>, problem: string) => assert.rejects(p, (e: { problem: string }) => e.problem === problem);

test("first save creates the file, and an unchanged record isn't saved again", async () => {
  const a = new Device().set("d01/note", "naïve 日本語 😀");
  await a.sync(); await a.sync();
  assert.equal(state.commits, 1); assert.equal(parse(text())["d01/note"].v, "naïve 日本語 😀");
});

test("a second device picks up everything and adds its own", async () => {
  const a = new Device().set("d01/task/1", true), b = new Device().set("d02/task/1", true);
  await a.sync(); await b.sync(); await a.sync();
  assert.deepEqual(Object.keys(a.rec).sort(), ["d01/task/1", "d02/task/1"]); assert.equal(serialize(a.rec), serialize(b.rec));
});

test("another device saving at the same moment loses nothing", async () => {
  const a = new Device().set("d01/note", "first"); await a.sync();
  a.set("d01/note", "from here");
  state.conflictOnce = () => put(stamp(parse(text()), "d01/note", "from there", Date.now() + 5000));
  await a.sync();
  const note = parse(text())["d01/note"].v as string;
  assert(note.includes("from here") && note.includes("from there"), note);
});

test("an edit made while a save is running isn't lost", async () => {
  const a = new Device().set("d01/task/1", true);
  state.conflictOnce = () => { a.set("d01/task/2", true); };
  await a.sync(); assert(a.rec["d01/task/2"]);
  await a.sync(); assert(parse(text())["d01/task/2"]);
});

test("each failure is named, and never damages either copy", async () => {
  const a = new Device().set("d01/note", "keep me");
  await fails(a.sync({ ...cfg, token: "old" }), "token");
  await fails(a.sync({ ...cfg, repo: "me/other" }), "repo");
  state.private = false; await fails(checkRepo(cfg), "public"); await fails(a.sync(), "public"); state.private = true;
  state.canWrite = false; await fails(a.sync(), "write"); state.canWrite = true;
  state.down = 429; await fails(a.sync(), "limit"); state.down = 503; await fails(a.sync(), "offline"); state.down = 0;
  state.file = { content: Buffer.from("oops").toString("base64"), sha: "x" }; await fails(a.sync(), "data"); assert.equal(text(), "oops");
  put({}); state.big = true; await fails(a.sync(), "data"); state.big = false;
  assert.equal(a.rec["d01/note"].v, "keep me"); assert.equal(state.commits, 0);
});
