import { DIAGRAMS } from "../content/diagrams.ts";
import { SOURCES } from "../content/sources.ts";
import { BASE } from "./site.ts";

export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

function cite(id: string) {
  const [title, publisher, url, date, tier] = SOURCES[id];
  return `<a class="cite" href="${esc(url)}" target="_blank" rel="noopener" title="${esc(`${title}. ${publisher}. ${date}`)}">(${tier === 3 ? "reported by " : ""}${esc(publisher.split(/,| \(/)[0])})</a>`;
}

/** Fills in diagrams and source links. Only for text written in src/content, never for anything a person typed. */
export const rich = (html: string) =>
  html.replace(/\{\{(\w+)\}\}/g, (_, k) => DIAGRAMS[k]).replace(/\[\[(\w+)\]\]/g, (_, k) => cite(k)).replace(/href="\//g, `href="${BASE}/`);
