# Search expert roadmap

A 30-day course on SEO, GEO and AEO: 30 lessons with diagrams, documented cases and labelled made-up examples, practice, reading and quizzes, plus the state of search in December 2026 and a forecast to the end of 2027.

Open it: https://kkling00.github.io/search-expert-roadmap/

Built with Next.js, React and Tailwind CSS. It is a static site, and a push to `main` tests and deploys it.

## How progress is saved

1. Every change is saved in the browser at once.
2. If you connect a private GitHub repository on the My record page, each change is also written there as `progress.json`. Every save is a commit, so you can open an older version on GitHub and copy text back from it.
3. You can download a backup and restore it. Restoring adds to your record, brings back a note you emptied, and never removes note text.

When two copies differ, the newest change to each field wins. A note edited on two devices at once keeps both texts. The access token stays in the browser. Use a fine-grained token that can only open the progress repository, because other pages on the same github.io address share this browser storage.

## Work on it

```bash
npm install
npm run dev      # http://localhost:3000/search-expert-roadmap/
npm test         # course content, record merging and GitHub sync against a fake GitHub
npm run links    # opens every source link
npm run build    # writes the site to out/
```

The course text is in `src/content`. Add new practice tasks and quiz questions at the end of their list, because saved progress refers to them by position.

The design follows the unslop skill by Damir Sokolovsky (@heydamir), CC BY 4.0. Icons are from Lucide, ISC licence.
