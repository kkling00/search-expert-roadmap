"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { best, comeback, count, nice, shuffled, stateOf, type Quizzed } from "@/lib/logic";
import { emptyDay } from "@/lib/record";
import { save, useRecord } from "@/lib/store";
import { SaveStatus } from "./nav";

const useDay = (id: string) => useRecord().view.days[id] ?? emptyDay();

/** This week's part of the map, with the open day marked. */
export function WeekStrip({ week, day }: { week: { id: string; day: number; title: string }[]; day: number }) {
  const { view } = useRecord();
  return (
    <ol className="flex max-w-md flex-wrap gap-y-2" aria-label="Days in this part">
      {week.map((d, i) => {
        const state = stateOf(view.days[d.id]), here = d.day === day;
        return (
          <li key={d.id} className="relative flex-1 last:flex-none">
            {i < week.length - 1 && <span aria-hidden="true" className="absolute left-4 right-[-1rem] top-1/2 -mt-0.5 h-1 bg-route opacity-30" />}
            <Link href={`/day/${d.day}/`} aria-current={here ? "page" : undefined} aria-label={`Day ${d.day}: ${d.title}${state === "done" ? ", done" : ""}`} title={d.title}
              className={`relative grid size-8 place-items-center rounded-full border-[3px] border-route text-sm font-medium tabular-nums transition-transform duration-150 active:scale-95 ${state === "done" ? "bg-route text-on-route" : "bg-page"} ${here ? "outline-2 outline-offset-2 outline-ink focus-visible:outline-4" : ""}`}>
              {d.day}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

const row = "flex cursor-pointer gap-3 py-2 leading-normal";
const box = "mt-0.5 size-5 shrink-0";

export function Tasks({ id, tasks }: { id: string; tasks: string[] }) {
  const { loaded } = useRecord(), day = useDay(id);
  return (
    <ul>
      {tasks.map((html, i) => (
        <li key={i}>
          <label className={row}>
            <input type="checkbox" className={box} disabled={!loaded} checked={!!day.tasks[i + 1]} onChange={(e) => save(`${id}/task/${i + 1}`, e.target.checked)} />
            <span className={day.tasks[i + 1] ? "text-mute" : ""} dangerouslySetInnerHTML={{ __html: html }} />
          </label>
        </li>
      ))}
    </ul>
  );
}

export type Reading = { id: string; title: string; publisher: string; url: string; date: string };
export function ReadingList({ id, items }: { id: string; items: Reading[] }) {
  const { loaded } = useRecord(), day = useDay(id);
  return (
    <ul>
      {items.map((s) => (
        <li key={s.id} className="flex gap-3 py-2">
          <label className="-m-3 self-start p-3"><input type="checkbox" className={`${box} block`} disabled={!loaded} aria-label={`I read: ${s.title}`} checked={!!day.read[s.id]} onChange={(e) => save(`${id}/read/${s.id}`, e.target.checked)} /></label>
          <span><a className="link" href={s.url} target="_blank" rel="noopener">{s.title}</a><small className="block text-sm text-mute">{s.publisher}, {s.date}</small></span>
        </li>
      ))}
    </ul>
  );
}

export function Notes({ id, prompt }: { id: string; prompt: string }) {
  const { loaded } = useRecord(), day = useDay(id);
  return (
    <>
      <p id="note-help" className="mb-3 text-second">{prompt}</p>
      <textarea id="note" rows={8} className="field resize-y" aria-describedby="note-help" disabled={!loaded} value={day.note} onChange={(e) => save(`${id}/note`, e.target.value)} />
      <SaveStatus className="mt-2" live={false} />
    </>
  );
}

export function Quiz({ id, review, own, bank }: { id: string; review: boolean; own: Quizzed[]; bank: Quizzed[] }) {
  const { loaded, view } = useRecord();
  const [round, setRound] = useState(0);
  const day = view.days[id] ?? emptyDay();
  return (
    <>
      {/* A review quiz depends on earlier answers, so it waits for the record. */}
      {review && !loaded ? <p className="text-second">Opening your record</p>
        : <Round key={`${round}-${loaded}`} id={id} review={review} own={own} extra={() => comeback(id, bank, view.days)} round={day.quiz.length} retry={round > 0} again={() => setRound(round + 1)} />}
      {day.quiz.length > 0 && <p className="mt-4 text-sm text-mute">Attempts: {day.quiz.map((t) => `${t.score} of ${t.total} on ${nice(t.at)}`).join(", ")}</p>}
    </>
  );
}

function Round({ id, review, own, extra, round, retry, again }: { id: string; review: boolean; own: Quizzed[]; extra: () => Quizzed[]; round: number; retry: boolean; again: () => void }) {
  const { loaded } = useRecord();
  // Fixed for the whole attempt, so nothing moves while you answer.
  const [items] = useState(() => [...own, ...extra()].map((q) => ({ ...q, order: shuffled(q.options.length, `${q.id}-${round}`) })));
  const [picks, setPicks] = useState<Record<string, number>>({});
  const [result, setResult] = useState<number | null>(null);
  const [gap, setGap] = useState<number | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const added = items.length - own.length;
  // A new round replaces the button that was just pressed, so focus needs a new home.
  useEffect(() => { if (retry) form.current?.querySelector("input")?.focus(); }, [retry]);

  function check() {
    const empty = items.findIndex((q) => picks[q.id] === undefined);
    if (empty >= 0) {
      setGap(empty);
      form.current?.querySelectorAll("fieldset")[empty].querySelector("input")?.focus();
      return;
    }
    const a: Record<string, 0 | 1> = Object.fromEntries(items.map((q) => [q.id, picks[q.id] === 0 ? 1 : 0]));
    const score = items.filter((q) => a[q.id]).length;
    save(`${id}/quiz/${crypto.randomUUID()}`, { score, total: items.length, a });
    setGap(null); setResult(score);
  }

  return (
    <form ref={form} onSubmit={(e) => { e.preventDefault(); check(); }}>
      {review && <p className="mb-4 text-second">{added ? `${added === 1 ? "1 question" : `${added} questions`} from earlier days, including any you missed, ${added === 1 ? "is" : "are"} added at the end.` : "Questions you miss in the lessons come back here, even if you got them right on a second try."}</p>}
      {items.map((q, i) => {
        const right = picks[q.id] === 0;
        return (
          <fieldset key={q.id} disabled={!loaded || result !== null} className="mb-7 min-w-0" aria-describedby={gap === i ? `${q.id}-gap` : undefined}>
            <legend className="mb-1 font-medium">{i + 1}. {q.q}{q.id.startsWith(id) ? "" : <span className="font-normal text-mute"> (from day {q.day})</span>}</legend>
            {gap === i && <p id={`${q.id}-gap`} className="mb-1 text-bad">Choose an answer to this question first</p>}
            {q.order.map((o) => (
              <label key={o} className={`-mx-3 flex gap-3 rounded-lg px-3 py-2 transition-colors duration-150 ${result === null ? "hover:bg-raised active:bg-raised" : o === 0 ? "font-medium" : picks[q.id] === o ? "text-bad" : "text-mute"}`}>
                <input type="radio" className={box} name={q.id} checked={picks[q.id] === o} onChange={() => { setPicks({ ...picks, [q.id]: o }); setGap(null); }} />
                <span>{q.options[o]}{result !== null && o === 0 && !right && " (correct answer)"}</span>
              </label>
            ))}
            {result !== null && <p className="appear mt-1"><b className={`font-medium ${right ? "text-good" : "text-bad"}`}>{right ? "Correct." : "Not quite."}</b> <span className="text-second">{q.why}</span></p>}
          </fieldset>
        );
      })}
      <p role="status" className={result !== null ? "mb-3 font-medium" : ""}>{result !== null ? `You got ${result} of ${items.length}` : ""}</p>
      {result === null ? <button className="btn" disabled={!loaded}>Check my answers</button>
        : <button className="btn btn-soft" type="button" onClick={again}>Try again in a new order</button>}
    </form>
  );
}

export function DayPanel({ id, day, tasks, reads, covers }: { id: string; day: number; tasks: number; reads: number; covers: string }) {
  const { loaded } = useRecord(), d = useDay(id), top = best(d);
  const rows = [
    ["Practice", `${count(d.tasks)} of ${tasks}`, "#practice"], ["Reading", `${count(d.read)} of ${reads}`, "#reading"],
    ["Notes", d.note ? "Written" : "Empty", "#notes"], ["Quiz", top === null ? "Not taken" : `Best ${top}%`, "#quiz"],
  ];
  return (
    <aside aria-label="Progress today" className="self-start rounded-2xl bg-side p-5 xl:sticky xl:top-8">
      <h2 className="font-semibold">Day {day}</h2>
      <dl className="mb-4 mt-2 text-[.9375rem]">
        {rows.map(([name, value, to]) => (
          <div key={name} className="flex items-center justify-between border-b border-hair">
            <dt><a href={to} className="flex min-h-11 items-center hover:underline">{name}</a></dt><dd className="tabular-nums text-second">{value}</dd>
          </div>
        ))}
      </dl>
      <button type="button" disabled={!loaded} className={`btn w-full ${d.doneAt ? "btn-soft" : ""}`} onClick={() => save(`${id}/done`, !d.doneAt)}>{d.doneAt ? "Reopen this day" : `Mark day ${day} as done`}</button>
      <p role="status" className="mt-2 text-sm text-mute">{d.doneAt ? `Finished on ${nice(d.doneAt)}` : ""}</p>
      <p className="mt-3 text-sm text-mute">Covers: {covers}</p>
    </aside>
  );
}
