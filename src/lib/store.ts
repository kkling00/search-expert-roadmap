import { useSyncExternalStore } from "react";
import { checkRepo, syncOnce, SyncError, type Config } from "./github.ts";
import { merge, parse, serialize, stamp, view, type Base, type Rec, type View } from "./record.ts";

// Every GitHub Pages site of one account shares the same storage, so the names must be specific.
const KEY = "search-expert-roadmap:record", CONFIG = "search-expert-roadmap:github", BASE_KEY = "search-expert-roadmap:base";
const WAIT = 8000;

export type Status = { kind: "device" | "saving" | "synced" | "waiting" | "stopped" | "unsaved"; text: string };
export type Snapshot = { loaded: boolean; rec: Rec; view: View; status: Status; repo: string | null };

const DEVICE: Status = { kind: "device", text: "Saved in this browser only" };
const EMPTY: Snapshot = { loaded: false, rec: {}, view: view({}), status: { kind: "device", text: "Opening your record" }, repo: null };
let snap = EMPTY, config: Config | null = null, timer: ReturnType<typeof setTimeout> | undefined, running = false, again = false, lastSync = 0;
const listeners = new Set<() => void>();

const update = (p: Partial<Snapshot>) => {
  snap = { ...snap, ...p, ...(p.rec ? { view: view(p.rec) } : {}) };
  listeners.forEach((f) => f());
};
const time = () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

function fromDisk(): Rec {
  const text = localStorage.getItem(KEY);
  if (!text) return {};
  try { return parse(text); } catch {
    localStorage.setItem(`${KEY}:unreadable`, text); // keep it, in case it can be repaired by hand
    return {};
  }
}

function baseFor(cfg: Config): Base {
  const b = JSON.parse(localStorage.getItem(BASE_KEY) ?? "{}");
  return b.repo === cfg.repo ? b.notes : {};
}

/** Another tab may have saved since, so every write starts from what is stored now. */
function commit(change: (r: Rec) => Rec) {
  let rec = snap.rec;
  try { rec = merge(rec, fromDisk()); } catch { /* storage is blocked: carry on in memory */ }
  rec = change(rec);
  try {
    localStorage.setItem(KEY, serialize(rec));
    update({ rec, ...(snap.status.kind === "unsaved" ? { status: DEVICE } : {}) });
  } catch {
    update({ rec, status: { kind: "unsaved", text: "This browser is blocking storage, so nothing is saved. Download a copy before you leave." } });
  }
}

export function save(key: string, v: unknown) {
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
  const cfg = config;
  running = true;
  update({ status: { kind: "saving", text: "Saving to GitHub" } });
  try {
    const next = await syncOnce(cfg, () => snap.rec, (r) => commit((now) => merge(now, r)), baseFor(cfg));
    if (config !== cfg) return;
    localStorage.setItem(BASE_KEY, JSON.stringify({ repo: cfg.repo, notes: next }));
    lastSync = Date.now();
    update({ status: { kind: "synced", text: `Saved to GitHub at ${time()}` } });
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
  await checkRepo(cfg);
  const base = await syncOnce(cfg, () => snap.rec, (r) => commit((now) => merge(now, r)), baseFor(cfg), true);
  await syncOnce(cfg, () => snap.rec, (r) => commit((now) => merge(now, r)), base);
  localStorage.setItem(CONFIG, JSON.stringify(cfg));
  localStorage.setItem(BASE_KEY, JSON.stringify({ repo: cfg.repo, notes: base }));
  config = cfg; lastSync = Date.now();
  update({ repo: cfg.repo, status: { kind: "synced", text: `Saved to GitHub at ${time()}` } });
}

export function disconnect() {
  clearTimeout(timer);
  config = null;
  localStorage.removeItem(CONFIG);
  update({ repo: null, status: DEVICE });
}

/** Adds a downloaded copy to this record. Newer changes win, and nothing is removed. */
export function restore(text: string) {
  const file = parse(text);
  commit((r) => merge(r, file));
  schedule(0);
  return Object.keys(file).length;
}

function boot() {
  try {
    const rec = fromDisk();
    config = JSON.parse(localStorage.getItem(CONFIG) ?? "null");
    update({ loaded: true, rec, repo: config?.repo ?? null, status: DEVICE });
  } catch {
    update({ loaded: true, status: { kind: "unsaved", text: "This browser is blocking storage, so nothing is saved. Download a copy before you leave." } });
  }
  sync();
  addEventListener("storage", (e) => {
    if (e.key === KEY && e.newValue) { try { update({ rec: merge(snap.rec, parse(e.newValue)) }); } catch { /* the other tab reports it */ } }
    if (e.key === CONFIG) { config = JSON.parse(e.newValue ?? "null"); update({ repo: config?.repo ?? null, ...(config ? {} : { status: DEVICE }) }); }
  });
  addEventListener("online", () => sync());
  document.addEventListener("visibilitychange", () => {
    if (document.hidden ? snap.status.kind === "saving" : Date.now() - lastSync > 60_000) sync();
  });
}

const subscribe = (f: () => void) => {
  listeners.add(f);
  if (snap === EMPTY) boot();
  return () => { listeners.delete(f); };
};
export const useRecord = () => useSyncExternalStore(subscribe, () => snap, () => EMPTY);
