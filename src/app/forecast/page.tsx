import type { Metadata } from "next";
import { FORECAST } from "@/content/outlook";
import { rich } from "@/lib/rich";

export const metadata: Metadata = { title: "Forecast" };
export default function Page() {
  return (
    <>
      <h1 className="title">Where search is heading</h1>
      <p className="lead mt-3">Nine predictions to the end of 2027, most likely first. The percentages are an AI&apos;s judgement (Claude) of the evidence in this course. Nobody measured them. Come back in June and December 2027 and score them.</p>
      <ol className="mt-8">
        {FORECAST.map((f) => (
          <li key={f.t} className="grid gap-x-10 gap-y-4 border-b border-hair py-8 md:grid-cols-[8rem_1fr]">
            <div className="max-w-52"><p className="text-4xl font-medium tabular-nums tracking-tight">{f.p}%</p><div className="mt-3 h-1.5 rounded-full bg-raised"><div className="h-full rounded-full bg-route" style={{ width: `${f.p}%` }} /></div></div>
            <div>
              <h2 className="max-w-[40ch] text-xl font-semibold leading-snug tracking-tight">{f.t}</h2>
              <p className="mt-1 text-sm text-mute">{f.by}</p>
              <dl className="mt-4 grid max-w-3xl gap-x-6 gap-y-3 sm:grid-cols-[8.5rem_1fr]">
                {[["Evidence for", f.why], ["Evidence against", f.against], ["Proven wrong if", f.wrong], ["What to do now", f.act]].map(([k, v]) => (
                  <div key={k} className="contents"><dt className="font-medium">{k}</dt><dd className="text-second" dangerouslySetInnerHTML={{ __html: rich(v) }} /></div>
                ))}
              </dl>
            </div>
          </li>
        ))}
      </ol>
      <h2 className="h2">If you only remember one thing</h2>
      <p className="max-w-[62ch]">Search is splitting into two screens: a list of pages, and an answer. Both reward the same work, which is being reachable, clear, original and trusted. Sell that work, and measure both screens.</p>
    </>
  );
}
