import type { Metadata } from "next";
import { ShareChart } from "@/components/share-chart";
import { CHECKED } from "@/content";
import { bars } from "@/content/diagrams";
import { STATE } from "@/content/outlook";
import { rich } from "@/lib/rich";

export const metadata: Metadata = { title: "Search trends" };
const Html = ({ html }: { html: string }) => <span dangerouslySetInnerHTML={{ __html: rich(html) }} />;
const Fig = ({ html }: { html: string }) => <div dangerouslySetInnerHTML={{ __html: rich(html) }} />;

export default function Page() {
  return (
    <>
      <h1 className="title">Search trends</h1>
      <p className="lead mt-3">Checked on {CHECKED}. AI answers are growing quickly, search still sends most visits, and people click less when an AI answer appears.</p>

      <h2 className="h2">AI&apos;s share of visits is small and rising fast</h2>
      <figure className="fig">
        <ShareChart points={STATE.share.points as [string, number][]} year={2026} />
        <figcaption><Html html={STATE.share.note} /></figcaption>
        <details className="mt-2 text-sm"><summary className="min-h-11 content-center">Show the numbers</summary>
          <table className="max-w-xs"><thead><tr><th>Month, 2026</th><th>Share of visits</th></tr></thead><tbody>{STATE.share.points.map(([m, v]) => <tr key={m}><td>{m}</td><td className="tabular-nums">{Number(v).toFixed(2)}%</td></tr>)}</tbody></table>
        </details>
      </figure>

      <div className="grid gap-x-12 xl:grid-cols-2">
        <section><h2 className="h2">ChatGPT sends almost all of it</h2><Fig html={bars(STATE.who as [string, number, string][], 100, "Share of visits from AI platforms, November 2026. Source: [[seranking]]")} /></section>
        <section><h2 className="h2">Three studies found fewer clicks</h2><Fig html={bars(STATE.clicks as [string, number, string][], 100, "Drop when an AI Overview or summary appears. Methods and dates differ, so don't average them. Pew's figure is worked out from its 15% and 8%. Sources: [[promarket]] [[ahctr]] [[pew]]")} /></section>
      </div>

      <h2 className="h2">Engine by engine</h2>
      <div className="overflow-x-auto"><table className="min-w-[44rem]"><thead><tr><th>Engine</th><th>Where it stands</th><th>What to work on</th><th>Source</th></tr></thead>
        <tbody>{STATE.engines.map(([name, ...cells]) => <tr key={name}><th scope="row">{name}</th>{cells.map((c, i) => <td key={i}><Html html={c} /></td>)}</tr>)}</tbody></table></div>

      <h2 className="h2">What happened in 2026</h2>
      <ol className="max-w-3xl">
        {STATE.timeline.map(([date, text, source]) => <li key={date} className="grid grid-cols-[4.5rem_1fr] gap-3 border-b border-hair py-2"><time className="tabular-nums text-mute">{date}</time><Html html={`${text} [[${source}]]`} /></li>)}
      </ol>

      <h2 className="h2">What to stop doing</h2>
      <div className="overflow-x-auto"><table className="min-w-[36rem]"><thead><tr><th>Tactic</th><th>Why</th><th>Source</th></tr></thead>
        <tbody>{STATE.stop.map(([name, why, source]) => <tr key={name}><th scope="row">{name}</th><td>{why}</td><td><Html html={source} /></td></tr>)}</tbody></table></div>
    </>
  );
}
