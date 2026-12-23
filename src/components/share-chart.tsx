"use client";
import { useState } from "react";

const W = 400, H = 240, L = 44, R = 24, T = 24, B = 34, TOP = 1.25;
export function ShareChart({ points, year }: { points: [string, number][]; year: number }) {
  const [on, setOn] = useState<number | null>(null);
  const x = (i: number) => L + (i * (W - L - R)) / (points.length - 1), y = (v: number) => H - B - (v / TOP) * (H - T - B);
  const last = points.length - 1, at = on ?? last;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full max-w-[540px] touch-pan-y" role="img" aria-label={`Line chart. ${points[0][1]}% in ${points[0][0]}, ${points[last][1]}% in ${points[last][0]} ${year}.`}
      onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setOn(Math.max(0, Math.min(last, Math.round((((e.clientX - r.left) / r.width) * W - L) / (x(1) - x(0)))))); }}
      onPointerLeave={() => setOn(null)}>
      {[0, 0.5, 1].map((v) => <g key={v}><line x1={L} x2={W - R} y1={y(v)} y2={y(v)} className="stroke-hair" /><text x={L - 8} y={y(v) + 4} textAnchor="end" className="fill-mute text-[13px] tabular-nums">{v}%</text></g>)}
      {points.map(([m], i) => <text key={m} x={x(i)} y={H - 8} textAnchor="middle" className={`text-[13px] ${i === at ? "fill-ink" : "fill-mute"}`}>{m}</text>)}
      {on !== null && <line x1={x(at)} x2={x(at)} y1={T} y2={H - B} className="stroke-field" />}
      <polyline points={points.map(([, v], i) => `${x(i)},${y(v)}`).join(" ")} fill="none" className="stroke-route" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x(at)} cy={y(points[at][1])} r={5.5} className="fill-route stroke-page" strokeWidth={2} />
      <text x={x(at)} y={y(points[at][1]) - 14} textAnchor="middle" className="fill-ink text-[15px] font-semibold tabular-nums">{points[at][1].toFixed(2)}%</text>
    </svg>
  );
}
