import { baseOf, merge, parse, same, serialize, view, type Base, type Rec } from "./record.ts";
import { API } from "./site.ts";

export type Config = { repo: string; token: string };
export type Problem = "token" | "repo" | "public" | "write" | "limit" | "offline" | "data";
const TEXT: Record<Problem, string> = {
  token: "GitHub no longer accepts this token. It has probably expired. Make a new one and connect again.",
  repo: "This token can't open that repository. Check the name, and check that the token includes the repository.",
  public: "That repository is public, so anyone could read your notes. Use a private one.",
  write: "This token can read the repository but can't save to it. Give it \"Contents: Read and write\".",
  limit: "GitHub asked for a pause. Saving will try again soon.",
  offline: "GitHub can't be reached. Saving will try again when you're online.",
  data: "The saved file on GitHub can't be read, so nothing was overwritten. Restore an older version of progress.json there, then try again.",
};
export class SyncError extends Error {
  problem: Problem;
  constructor(problem: Problem) { super(TEXT[problem]); this.problem = problem; }
}

const encode = (s: string) => btoa(Array.from(new TextEncoder().encode(s), (b) => String.fromCharCode(b)).join(""));
const decode = (s: string) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g, "")), (c) => c.charCodeAt(0)));

async function call(cfg: Config, path: string, body?: object) {
  let r: Response;
  try {
    r = await fetch(`${API}/repos/${cfg.repo}${path}`, {
      method: body ? "PUT" : "GET", cache: "no-store", body: body && JSON.stringify(body),
      headers: { accept: "application/vnd.github+json", authorization: `Bearer ${cfg.token}` },
    });
  } catch { throw new SyncError("offline"); }
  if (r.status === 401) throw new SyncError("token");
  if (r.status === 429 || (r.status === 403 && (r.headers.get("retry-after") || r.headers.get("x-ratelimit-remaining") === "0"))) throw new SyncError("limit");
  if (r.status === 403) throw new SyncError(body ? "write" : "repo");
  if (r.status >= 500) throw new SyncError("offline");
  return r;
}

export async function checkRepo(cfg: Config) {
  const r = await call(cfg, "");
  if (!r.ok) throw new SyncError("repo");
  if (!(await r.json()).private) throw new SyncError("public");
}

const FILE = "/contents/progress.json";
async function load(cfg: Config): Promise<{ rec: Rec; sha: string } | null> {
  const r = await call(cfg, FILE);
  if (r.status === 404) return null; // no file yet, or no such repository: checkRepo tells them apart before the first write
  if (!r.ok) throw new SyncError("data");
  const f = await r.json();
  // Files over 1 MB come back without their text. Treating that as empty would wipe the record.
  if (f.encoding !== "base64") throw new SyncError("data");
  try { return { rec: parse(decode(f.content)), sha: f.sha }; } catch { throw new SyncError("data"); }
}

/**
 * Pull, merge, then push. `read` and `write` touch the copy on this device.
 * Nothing waits between them, so an edit made during a request is never lost.
 * `sent` holds the note times of the last upload, whose answer may never have arrived.
 */
export async function syncOnce(cfg: Config, read: () => Rec, write: (r: Rec) => void, base: Base, { force = false, sent = {}, onSend = () => {} }: { force?: boolean; sent?: Base; onSend?: (notes: Base) => void } = {}): Promise<Base> {
  for (let attempt = 0; attempt < 4; attempt++) {
    const remote = await load(cfg);
    const merged = remote ? merge(read(), remote.rec, base, sent) : read();
    write(merged);
    if (remote && !force && same(merged, remote.rec)) return baseOf(merged);
    await checkRepo(cfg); // it may have been made public since the last save
    onSend(sent = baseOf(merged));
    const days = Object.values(view(merged).days).filter((d) => d.doneAt).length;
    const r = await call(cfg, FILE, { message: `Progress: ${days} of 30 days done`, content: encode(serialize(merged)), sha: remote?.sha });
    if (r.ok) return baseOf(merged);
    if (r.status === 404) throw new SyncError("write");
    if (r.status !== 409 && r.status !== 422) throw new SyncError("data");
    base = remote ? baseOf(remote.rec) : base; // another device saved first, so pull again
    await new Promise((ok) => setTimeout(ok, 200 * (attempt + 1)));
  }
  throw new SyncError("limit");
}
