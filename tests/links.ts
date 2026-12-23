// Opens every source link once. Run: npm run links
import { SOURCES } from "../src/content/sources.ts";
const agent = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36";
const bad = (await Promise.all(Object.entries(SOURCES).map(async ([id, s]) => {
  try { const r = await fetch(s[2], { signal: AbortSignal.timeout(25_000), headers: { "user-agent": agent } }); return r.ok ? "" : `${r.status} ${id} ${s[2]}`; }
  catch (e) { return `${(e as Error).name} ${id} ${s[2]}`; }
}))).filter(Boolean);
console.log(bad.length ? bad.join("\n") : `All ${Object.keys(SOURCES).length} links opened.`);
process.exitCode = bad.length ? 1 : 0;
