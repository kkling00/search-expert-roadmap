import type { Metadata } from "next";
import { CHECKED } from "@/content";
import { SOURCES } from "@/content/sources";

export const metadata: Metadata = { title: "Sources" };
const KINDS = [
  ["Official", "The platform's own documentation or statement, and its own tools."],
  ["Studies", "Data with a method you can check. These show patterns, and most can't prove a cause."],
  ["News, opinion and guides", "Reported by someone else, or a teaching resource. Used with care."],
];
export default function Page() {
  const all = Object.entries(SOURCES);
  return (
    <>
      <h1 className="title">Sources</h1>
      <p className="lead mt-3">{all.length} sources, links last checked on {CHECKED}. AI search changes monthly, so check the date before you quote anything.</p>
      {KINDS.map(([name, about], i) => (
        <section key={name}>
          <h2 className="h2">{name}</h2><p className="mb-4 text-second">{about}</p>
          <ul className="grid gap-x-12 xl:grid-cols-2">
            {all.filter(([, s]) => s[4] === i + 1).map(([id, [title, publisher, url, date, , used]]) => (
              <li key={id} className="border-b border-hair py-2.5"><a className="link" href={url} target="_blank" rel="noopener">{title}</a><small className="block text-sm text-mute">{publisher}, {date}{used ? "" : ". Suggested reading, not used as evidence"}</small></li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
