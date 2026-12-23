import type { Metadata } from "next";
import { AllNotes, Lessons, OtherStudy, Saving, Summary } from "@/components/record";
import { LESSONS } from "@/content";
import { outlineOf } from "@/lib/logic";

export const metadata: Metadata = { title: "My record" };
export default function Page() {
  const outline = LESSONS.map(outlineOf);
  return (
    <>
      <h1 className="title">My record</h1>
      <Summary outline={outline} />
      <h2 className="h2" id="saving">Where your progress is saved</h2><Saving outline={outline} />
      <h2 className="h2">Lessons</h2><Lessons outline={outline} />
      <h2 className="h2">Notes</h2><AllNotes outline={outline} />
      <h2 className="h2">Other study</h2>
      <p className="mb-5 max-w-[62ch] text-second">Log anything you studied outside the lessons, such as a video, an article or a client call.</p>
      <OtherStudy />
    </>
  );
}
