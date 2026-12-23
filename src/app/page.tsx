import { RouteMap } from "@/components/map";
import { dayOf, LESSONS, SHORT, WEEKS } from "@/content";

export default function Page() {
  return <RouteMap weeks={WEEKS} stops={LESSONS.map((l, i) => ({ id: l.id, day: dayOf(l.id), week: l.week, short: SHORT[i], title: l.title, review: !!l.review }))} />;
}
