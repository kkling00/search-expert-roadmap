"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { addDays, calendarDay, nice, stateOf, TOTAL, ymd, type DayState } from "@/lib/logic";
import { save, useRecord } from "@/lib/store";
import { Icon } from "./icons";

export type Stop = { id: string; day: number; week: number; short: string; title: string; review: boolean };
const SAY: Record<DayState, string> = { todo: "", going: ", started", done: ", done" };

export function RouteMap({ stops, weeks }: { stops: Stop[]; weeks: string[] }) {
  const { loaded, view } = useRecord();
  const [today, setToday] = useState("");
  useEffect(() => setToday(ymd(new Date())), []);
  const { start, days } = view;
  const done = stops.filter((s) => days[s.id]?.doneAt).length;
  const next = stops.find((s) => !days[s.id]?.doneAt);

  let where = "One lesson a day, with practice, a quiz and a saved record of everything you learn.";
  if (!next) where = "You finished all 30 days. Now publish the next study.";
  else if (start && today) {
    const day = calendarDay(start, today), late = Math.min(day, TOTAL) - 1 - done;
    where = day < 1 ? `You start on ${nice(start)}.`
      : `${day > TOTAL ? `You started on ${nice(start)}.` : `Today is day ${day} by the calendar.`} Next up: ${next.title}.${late > 1 ? ` You are ${late} days behind. Don't double up, just do the next one.` : late < 0 && day <= TOTAL ? " You are up to date." : ""}`;
  }

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <div className="max-w-2xl">
          <h1 className="title">SEO, GEO and AEO in 30 days</h1>
          <p className="lead mt-3">{where}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {next ? <Link className="btn" href={`/day/${next.day}/`}>{days[next.id]?.startedAt || done ? "Continue with" : "Open"} day {next.day}</Link> : <Link className="btn" href="/record/">See your record</Link>}
          {loaded && !start && <button className="btn btn-soft" type="button" onClick={() => save("start", ymd(new Date()))}>Start the 30 days today</button>}
          {start && <label className="flex items-center gap-2 text-sm text-second">Start date <input className="field w-auto! py-2!" type="date" max="9999-12-31" value={start} onChange={(e) => e.target.value && save("start", e.target.value)} /></label>}
        </div>
      </header>

      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-second">
        <p className="font-medium text-ink tabular-nums">{done} of {TOTAL} days done</p>
        <p>About two hours on most days: 30 minutes on the lesson, 30 on reading, 50 on practice and 10 on the quiz. Allow about four hours on days 5 and 16, half a day or more on days 14, 21 and 28, and a full day for day 30. You can split any of them over two days.</p>
      </div>

      <ol className="map mt-8" aria-label="The 30 days, in five parts">
        {weeks.map((name, i) => {
          const mine = stops.filter((s) => s.week === i + 1), back = i % 2 === 1;
          return (
            <li key={name} className={`week ${back ? "back" : ""} ${days[mine[0].id]?.doneAt ? "on-week" : ""}`} data-week={i + 1}>
              <h2 className="week-name"><span className="font-semibold">{i < 4 ? `Week ${i + 1}` : "Last two days"}</span> <span className="font-normal text-second">{name}</span></h2>
              <ol className="stops">
                {mine.map((s, j) => {
                  const state = stateOf(days[s.id]), here = loaded && s === next;
                  return (
                    <li key={s.id} className={`stop ${state} ${s.review ? "review" : ""} ${state === "done" ? "on" : ""}`} style={{ gridColumn: back ? 7 - j : j + 1 }}>
                      {s.day > 1 && <span className={j ? "rail" : "turn"} aria-hidden="true" />}
                      {here && <span className="here">You are here</span>}
                      <Link href={`/day/${s.day}/`} aria-current={here ? "step" : undefined}>
                        {state === "done" && <Icon name="check" size={16} stroke={3} className="tick" />}
                        <span className="name">{s.short}</span>
                        <small>Day {s.day}{start ? `, ${nice(addDays(start, s.day - 1), false)}` : ""}</small>
                        <span className="sr-only">. {s.title}{SAY[state]}</span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </li>
          );
        })}
      </ol>
    </>
  );
}
