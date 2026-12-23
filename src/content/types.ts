/** [question, options with the correct one first, why] */
export type Question = [string, string[], string];
/** [title, publisher, url, date of the page or data, tier, 1 = opened and used as evidence] */
export type Source = [string, string, string, string, 1 | 2 | 3, 0 | 1];
export type Term = [string, string];
export type Lesson = {
  id: string; week: number; review?: true; title: string; covers: string; goal: string; body: string;
  right: [string, string]; wrong: [string, string]; tasks: string[]; save: string; quiz: Question[]; read: string[];
};
