"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { best, count, markdown, nice, TOTAL, ymd, type Outline } from "@/lib/logic";
import { serialize } from "@/lib/record";
import { connect, disconnect, restore, save, sync, useRecord } from "@/lib/store";

export function Summary({ outline }: { outline: Outline[] }) {
  const { view } = useRecord();
  const all = outline.map((l) => view.days[l.id]), scores = all.map(best).filter((s) => s !== null);
  const sum = (f: (d: (typeof all)[number]) => number) => all.reduce((t, d) => t + f(d), 0);
  const facts = [
    ["Days done", `${sum((d) => (d?.doneAt ? 1 : 0))} of ${TOTAL}`], ["Practice tasks", String(sum((d) => count(d?.tasks)))],
    ["Sources read", String(sum((d) => count(d?.read)))], ["Average best quiz", scores.length ? `${Math.round(scores.reduce((a, b) => a + b) / scores.length)}%` : "None yet"],
  ];
  return (
    <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-4">
      {facts.map(([k, v]) => <div key={k}><dt className="text-sm text-mute">{k}</dt><dd className="mt-1 text-2xl font-medium tabular-nums tracking-tight">{v}</dd></div>)}
    </dl>
  );
}

function download(name: string, text: string, type: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export function Saving({ outline }: { outline: Outline[] }) {
  const { loaded, rec, view, status, repo } = useRecord();
  const [message, setMessage] = useState(""), [busy, setBusy] = useState(false);
  const file = useRef<HTMLInputElement>(null);
  const owner = loaded && location.hostname.endsWith(".github.io") ? location.hostname.split(".")[0] : "";
  const tokenPage = `https://github.com/settings/personal-access-tokens/new?name=Search+roadmap+progress&description=Saves+my+course+progress&expires_in=90&contents=write${owner ? `&target_name=${owner}` : ""}`;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true); setMessage("Testing the connection");
    try {
      await connect({ repo: String(f.get("repo")).trim().replace(/^https:\/\/github\.com\/|\/$/g, ""), token: String(f.get("token")).trim() });
      setMessage("Connected. A test save was written to your repository and read back.");
    } catch (err) { setMessage(err instanceof Error ? err.message : "Something went wrong. Try again."); }
    setBusy(false);
  }
  async function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    try { setMessage(`Restored ${restore(await f.text())} saved items from ${f.name}. Anything newer here was kept.`); }
    catch (err) { setMessage(err instanceof Error ? err.message : "That file can't be read."); }
    e.target.value = "";
  }

  return (
    <>
      <p className="text-second">{status.text}{repo && status.kind === "synced" ? `, in ${repo}` : ""}</p>
      {repo && (
        <div className="mt-4 flex flex-wrap gap-3">
          <button className="btn btn-soft" type="button" onClick={() => sync()}>Save to GitHub now</button>
          <a className="btn btn-soft" href={`https://github.com/${repo}/commits`} target="_blank" rel="noopener">See every saved version</a>
          <button className="btn btn-soft" type="button" onClick={() => { disconnect(); setMessage("Disconnected. Your record is still in this browser and on GitHub."); }}>Disconnect this browser</button>
        </div>
      )}
      {(!repo || status.kind === "stopped") && (
        <>
          <p className="mt-3 max-w-[62ch]">A browser can lose its data. Safari deletes it after seven days of browsing without a visit to this site. Connect a private GitHub repository once, and every change is also saved there with its full history. It also lets you carry on from another device.</p>
          <ol className="mt-4 max-w-[62ch] list-decimal space-y-2 pl-5">
            <li><a className="link" href="https://github.com/new" target="_blank" rel="noopener">Create a private repository</a> on GitHub, for example search-roadmap-progress. Skip this if you already have one.</li>
            <li><a className="link" href={tokenPage} target="_blank" rel="noopener">Open the GitHub token page</a>. The name, the 90 days and the permission are already filled in.</li>
            <li>Under “Repository access”, choose “Only select repositories” and pick your private progress repository.</li>
            <li>Check that “Contents” says “Read and write”, then generate the token and copy it.</li>
            <li>Paste it here. It is kept in this browser and sent only to GitHub. Any other page on this github.io address could read it, which is why it should open one repository and nothing else.</li>
          </ol>
          <form onSubmit={submit} className="mt-5 grid max-w-md gap-4">
            <label className="grid gap-1 text-sm font-medium">Private repository<input key={`${loaded}${repo}`} className="field font-normal" name="repo" required title="owner/repository, for example your-name/search-roadmap-progress" pattern="(https://github\.com/)?[\w.\-]+/[\w.\-]+/?" defaultValue={repo ?? (owner ? `${owner}/search-roadmap-progress` : "")} placeholder="your-name/search-roadmap-progress" autoCapitalize="none" autoCorrect="off" spellCheck={false} /></label>
            <label className="grid gap-1 text-sm font-medium">Token<input className="field font-normal" name="token" type="password" required autoComplete="off" placeholder="github_pat_" /></label>
            <button className="btn justify-self-start" disabled={busy || !loaded}>Connect and test</button>
          </form>
        </>
      )}
      <p role="status" className="mt-4 min-h-6 max-w-[62ch] font-medium">{message}</p>
      <h3 className="mt-6 font-semibold">Copies you keep yourself</h3>
      <div className="mt-3 flex flex-wrap gap-3">
        <button className="btn btn-soft" type="button" disabled={!loaded} onClick={() => download(`search-roadmap-${ymd(new Date())}.json`, serialize(rec), "application/json")}>Download a backup</button>
        <button className="btn btn-soft" type="button" disabled={!loaded} onClick={() => file.current?.click()}>Restore from a backup</button>
        <button className="btn btn-soft" type="button" disabled={!loaded} onClick={() => download(`search-roadmap-${ymd(new Date())}.md`, markdown(outline, view, ymd(new Date())), "text/markdown")}>Download as readable text</button>
        <input ref={file} type="file" accept=".json,application/json" hidden onChange={pick} aria-label="Backup file" />
      </div>
    </>
  );
}

export function Lessons({ outline }: { outline: Outline[] }) {
  const { view } = useRecord();
  return (
    <div className="overflow-x-auto">
      <table className="min-w-[36rem] tabular-nums">
        <thead><tr><th>Day</th><th>Lesson</th><th>Finished</th><th>Practice</th><th>Reading</th><th>Best quiz</th></tr></thead>
        <tbody>
          {outline.map((l) => {
            const d = view.days[l.id], top = best(d);
            return (
              <tr key={l.id}><td>{l.day}</td><th scope="row"><Link className="hover:underline" href={`/day/${l.day}/`}>{l.title}</Link></th>
                <td>{d?.doneAt ? nice(d.doneAt) : d?.startedAt ? "Started" : ""}</td><td>{count(d?.tasks)} of {l.tasks.length}</td><td>{count(d?.read)} of {l.read.length}</td><td>{top === null ? "" : `${top}%`}</td></tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function AllNotes({ outline }: { outline: Outline[] }) {
  const { view } = useRecord();
  const notes = outline.filter((l) => view.days[l.id]?.note);
  if (!notes.length) return <p className="text-second">Notes you write in a lesson appear here.</p>;
  return notes.map((l) => (
    <details key={l.id} open className="border-b border-hair py-2">
      <summary className="min-h-11 content-center font-medium">Day {l.day}: {l.title}</summary>
      <p className="max-w-[68ch] whitespace-pre-wrap pb-3 text-second [overflow-wrap:anywhere]">{view.days[l.id].note}</p>
    </details>
  ));
}

export function OtherStudy() {
  const { loaded, view } = useRecord();
  function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    save(`log/${crypto.randomUUID()}`, { what: String(f.get("what")).trim(), url: String(f.get("url")).trim() });
    e.currentTarget.reset();
  }
  return (
    <>
      <form onSubmit={add} className="grid max-w-md gap-4">
        <label className="grid gap-1 text-sm font-medium">What did you study?<input className="field font-normal" name="what" required maxLength={300} pattern=".*\S.*" /></label>
        <label className="grid gap-1 text-sm font-medium">Link, if there is one<input className="field font-normal" name="url" type="url" pattern="https?://.*" placeholder="https://" /></label>
        <button className="btn justify-self-start" disabled={!loaded}>Add to my record</button>
      </form>
      <ul className="mt-6 max-w-3xl">
        {view.log.map((e) => (
          <li key={e.id} className="grid grid-cols-[7rem_1fr] gap-3 border-b border-hair py-2">
            <time className="tabular-nums text-mute">{nice(e.at)}</time>
            {/* Restored files could hold any text, so only web links become links. */}
            {/^https?:\/\//.test(e.url) ? <a className="link" href={e.url} target="_blank" rel="noopener">{e.what}</a> : <span>{e.what}</span>}
          </li>
        ))}
      </ul>
    </>
  );
}
