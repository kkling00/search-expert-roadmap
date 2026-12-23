import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { DayPanel, Notes, Quiz, ReadingList, Tasks, WeekStrip } from "@/components/lesson";
import { dayOf, LESSONS, WEEKS } from "@/content";
import { SOURCES } from "@/content/sources";
import { TERMS } from "@/content/terms";
import { bankFor, plain, questionsOf } from "@/lib/logic";
import { rich } from "@/lib/rich";

type Props = { params: Promise<{ n: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => LESSONS.map((l) => ({ n: String(dayOf(l.id)) }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = LESSONS[Number((await params).n) - 1];
  return { title: `Day ${dayOf(l.id)}: ${l.title}`, description: plain(l.goal) };
}

const Html = ({ html, className }: { html: string; className?: string }) => <div className={className} dangerouslySetInnerHTML={{ __html: rich(html) }} />;

function Case({ good, example: [title, html] }: { good: boolean; example: [string, string] }) {
  return (
    <section className="min-w-0 rounded-2xl bg-card p-5 ring-1 ring-hair">
      <h3 className={`flex items-center gap-2 text-[.9375rem] font-medium ${good ? "text-good" : "text-bad"}`}><Icon name={good ? "check" : "x"} stroke={2} />{good ? "Done right" : "Done wrong"}</h3>
      <p className="mb-2 mt-3 font-semibold">{title}</p>
      <Html className="prose text-second" html={/^\s*</.test(html) ? html : `<p>${html}</p>`} />
      {!html.includes("[[") && <p className="text-sm text-mute">Made-up illustration, not a documented case</p>}
    </section>
  );
}

export default async function Page({ params }: Props) {
  const n = Number((await params).n), l = LESSONS[n - 1], prev = LESSONS[n - 2], next = LESSONS[n], terms = TERMS[l.id];
  return (
    <article data-week={l.week}>
      <header>
        <WeekStrip day={n} week={LESSONS.filter((x) => x.week === l.week).map((x) => ({ id: x.id, day: dayOf(x.id), title: x.title }))} />
        <p className="mt-6 text-[.9375rem] text-second"><Link className="hover:underline" href="/">Map</Link> / {l.week < 5 ? `Week ${l.week}: ` : ""}{WEEKS[l.week - 1]}</p>
        <h1 className="title mt-1">{l.title}</h1>
        <p className="lead mt-3"><span className="font-medium text-ink">After today you can</span> {l.goal[0].toLowerCase() + l.goal.slice(1)}</p>
      </header>
      <div className="mt-10 grid gap-x-14 gap-y-12 xl:grid-cols-[minmax(0,1fr)_17rem]">
        <div className="min-w-0">
          <Html className="prose" html={l.body} />
          {terms && <div className="prose mt-9"><h2>More terms to know</h2><dl>{terms.map(([t, d]) => <div key={t}><dt>{t}</dt><dd dangerouslySetInnerHTML={{ __html: rich(d) }} /></div>)}</dl></div>}
          <h2 className="h2">What it looks like in practice</h2>
          <div className="grid gap-4 md:grid-cols-2"><Case good example={l.right} /><Case good={false} example={l.wrong} /></div>
          <div className="max-w-[68ch]">
            <h2 className="h2" id="practice">Practice</h2><Tasks id={l.id} tasks={l.tasks} />
            <h2 className="h2" id="reading">Reading</h2>
            <ReadingList id={l.id} items={l.read.map((id) => { const [title, publisher, url, date] = SOURCES[id]; return { id, title, publisher, url, date }; })} />
            <h2 className="h2" id="notes"><label htmlFor="note">Your notes</label></h2><Notes id={l.id} prompt={l.save} />
            <h2 className="h2" id="quiz">Quiz</h2><Quiz id={l.id} review={!!l.review} own={questionsOf(l)} bank={bankFor(l, LESSONS)} />
          </div>
        </div>
        <DayPanel id={l.id} day={n} tasks={l.tasks.length} reads={l.read.length} covers={l.covers} />
      </div>
      <nav aria-label="Lessons" className="mt-14 flex justify-between gap-6 border-t border-hair pt-3">
        {prev ? <Link className="flex min-h-11 items-center hover:underline" href={`/day/${n - 1}/`}>Day {n - 1}: {prev.title}</Link> : <span />}
        {next ? <Link className="flex min-h-11 items-center text-right hover:underline" href={`/day/${n + 1}/`}>Day {n + 1}: {next.title}</Link> : <Link className="flex min-h-11 items-center hover:underline" href="/record/">See your record</Link>}
      </nav>
    </article>
  );
}
