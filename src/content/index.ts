import { week1 } from "./week1.ts";
import { week2 } from "./week2.ts";
import { week3 } from "./week3.ts";
import { week4 } from "./week4.ts";
import type { Lesson } from "./types.ts";

export const LESSONS: Lesson[] = [...week1, ...week2, ...week3, ...week4];
export const WEEKS = ["How search and AI answers work", "Make a site easy to read", "Earn trust", "Every engine, measured", "Finish"];
export const dayOf = (id: string) => Number(id.slice(1));
/** The date every source link was last opened. */
export const CHECKED = "23 December 2026";

/** Names short enough to sit under a station on the map. */
export const SHORT = [
  "Three terms", "Search engines", "AI answers", "Search intent", "Buyer questions", "Evidence or hype", "Review 1",
  "Crawlers", "Site structure", "JavaScript", "Page speed", "On-page", "Structured data", "Review 2",
  "Useful content", "Answer pages", "Topic clusters", "Links and PR", "Mentions", "Traffic drops", "Review 3",
  "ChatGPT", "Google AI and others", "Local search", "Shops and agents", "Video and apps", "Measuring", "Review 4",
  "The forecast", "Capstone",
];
