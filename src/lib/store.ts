import { useSyncExternalStore } from "react";
import { checkRepo, syncOnce, SyncError, type Config } from "./github.ts";
import { baseOf, merge, parse, serialize, stamp, validValue, view, type Base, type Rec, type View } from "./record.ts";

// Every GitHub Pages site of one account shares the same storage, so the names must be specific.
const KEY = "search-expert-roadmap:record", CONFIG = "search-expert-roadmap:github", BASE_KEY = "search-expert-roadmap:base";
const WAIT = 8000;

export type Status = { kind: "device" | "saving" | "synced" | "waiting" | "stopped" | "unsaved"; text: string };
export type Snapshot = { loaded: boolean; rec: Rec; view: View; status: Status; repo: string | null };

const BLOCKED: Status = { kind: "unsaved", text: "This browser is blocking storage, so nothing is saved here. Download a copy before you leave." };
const DAMAGED: Status = { kind: "stopped", text: "The record in this browser was damaged and has been set aside. Connect GitHub or restore a backup to bring it back." };
const DEVICE: Status = { kind: "device", text: "Saved in this browser only" };
const EMPTY: Snapshot = { loaded: false, rec: {}, view: view({}), status: { kind: "device", text: "Opening your record" }, repo: null };
let snap = EMPTY, config: Config | null = null, timer: ReturnType<typeof setTimeout> | undefined, running = false, again = false, lastSync = 0, edits = 0, blocked = false, damaged = false;
const listeners = new Set<() => void>();

const update = (p: Partial<Snapshot>) => {
  if (blocked && p.status) p = { ...p, status: BLOCKED }; // a good GitHub save must not hide it
  snap = { ...snap, ...p, ...(p.rec ? { view: view(p.rec) } : {}) };
  listeners.forEach((f) => f());
};
const synced = (): Status => ({ kind: "synced", text: `Saved to GitHub at ${new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}${damaged ? ". The copy in this browser was damaged and set aside, so check your latest notes" : ""}` });

function fromDisk(): Rec {
  const text = localStorage.getItem(KEY);
  if (!text) return {};
  try { return parse(text); } catch {
    localStorage.setItem(`${KEY}:unreadable:${Date.now()}`, text); // keep it, in case it can be repaired by hand
    localStorage.removeItem(KEY);
    damaged = true;
    update({ status: DAMAGED });
    return {};
  }
}

function stored<T>(key: string): T | null {
  try { return JSON.parse(localStorage.getItem(key) ?? "null"); } catch { return null; }
}
type Synced = { repo: string; notes: Base; sent?: Base };
const setBase = (b: Synced) => { try { localStorage.setItem(BASE_KEY, JSON.stringify(b)); } catch { /* storage is blocked: commit reports it */ } };

/** One sync, remembering what GitHub was last known to hold. */
async function run(cfg: Config, force = false) {
  const b = stored<Synced>(BASE_KEY), known = b?.repo === cfg.repo ? b : { repo: cfg.repo, notes: {} };
  const notes = await syncOnce(cfg, () => snap.rec, (r) => commit((now) => merge(now, r)), known.notes, { force, sent: known.sent, onSend: (sent) => setBase({ ...known, sent }) });
  setBase({ repo: cfg.repo, notes });
}

/** Another tab may have saved since, so every write starts from what is stored now. */
function commit(change: (r: Rec) => Rec) {
  let rec: Rec | undefined;
  try {
    rec = change(merge(snap.rec, fromDisk())); // if the stored copy can't be read or set aside, don't write over it
    localStorage.setItem(KEY, serialize(rec));
    const cleared = blocked; blocked = false;
    update({ rec, ...(cleared ? { status: DEVICE } : {}) });
  } catch {
    blocked = true;
    update({ rec: rec ?? change(snap.rec), status: BLOCKED });
  }
}

export function save(key: string, v: unknown) {
  if (!validValue(key, v)) return; // one bad value would make the whole file unreadable
  edits++;
  commit((r) => {
    const day = key.match(/^d\d\d/)?.[0];
    if (day && !r[`${day}/started`]) r = stamp(r, `${day}/started`, true);
    return stamp(r, key, v);
  });
  schedule();
}

function schedule(wait = WAIT) {
  if (!config) return;
  clearTimeout(timer);
  if (snap.status.kind !== "stopped") update({ status: { kind: "saving", text: "Saving to GitHub" } });
  timer = setTimeout(sync, wait);
}

export async function sync(): Promise<void> {
  clearTimeout(timer);
  if (!config) return;
  if (running) { again = true; return; }
  const cfg = config, before = edits;
  running = true;
  update({ status: { kind: "saving", text: "Saving to GitHub" } });
  try {
    await run(cfg);
    if (config !== cfg) return;
    lastSync = Date.now();
    if (edits === before) update({ status: synced() });
  } catch (e) {
    if (config !== cfg) return;
    const p = e instanceof SyncError ? e : new SyncError("offline");
    const retry = p.problem === "offline" || p.problem === "limit";
    update({ status: { kind: retry ? "waiting" : "stopped", text: p.message } });
    if (retry) timer = setTimeout(sync, 60_000);
  } finally {
    running = false;
    if (again) { again = false; schedule(0); }
  }
}

/** Proves the token works by writing to the repository and reading the file back. */
export async function connect(cfg: Config) {
  const before = edits;
  await checkRepo(cfg);
  await run(cfg, true);
  await run(cfg);
  localStorage.setItem(CONFIG, JSON.stringify(cfg));
  config = cfg; lastSync = Date.now();
  update({ repo: cfg.repo, status: synced() });
  if (edits !== before) schedule();
}

export function disconnect() {
  clearTimeout(timer);
  config = null;
  localStorage.removeItem(CONFIG);
  update({ repo: null, status: DEVICE });
}

/** Adds a downloaded copy to this record. A note that is newer in the file is added to the one here, not swapped for it. A note that is empty here comes back. */
export function restore(text: string) {
  const file = parse(text);
  edits++;
  commit((r) => {
    const out = merge(r, file, Object.fromEntries(Object.entries(baseOf(file)).filter(([k, at]) => r[k] && at < r[k].at)));
    return Object.keys(baseOf(file)).reduce((o, k) => (String(o[k].v).trim() ? o : stamp(o, k, file[k].v)), out);
  });
  schedule(0);
  return Object.keys(file).length;
}

function boot() {
  try {
    snap = { ...snap, status: DEVICE };
    const rec = fromDisk();
    config = stored<Config>(CONFIG);
    update({ loaded: true, rec, repo: config?.repo ?? null });
  } catch {
    blocked = true;
    update({ loaded: true, status: BLOCKED });
  }
  sync();
  addEventListener("storage", (e) => {
    if (e.key === KEY && e.newValue) { try { update({ rec: merge(snap.rec, parse(e.newValue)) }); } catch { /* the other tab reports it */ } }
    if (e.key === CONFIG) { config = stored<Config>(CONFIG); update({ repo: config?.repo ?? null, ...(config ? {} : { status: DEVICE }) }); }
  });
  addEventListener("online", () => sync());
  // A page that was frozen in the background missed the storage event, and typing in it would overwrite newer text.
  const reread = () => { try { update({ rec: merge(snap.rec, fromDisk()) }); } catch { /* the next save reports it */ } };
  addEventListener("pageshow", (e) => { if (e.persisted) reread(); });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) reread();
    if (document.hidden ? snap.status.kind === "saving" : Date.now() - lastSync > 60_000) sync();
  });
}

export const current = () => snap;
export const subscribe = (f: () => void) => {
  listeners.add(f);
  if (snap === EMPTY) boot();
  return () => { listeners.delete(f); };
};
export const useRecord = () => useSyncExternalStore(subscribe, current, () => EMPTY);
