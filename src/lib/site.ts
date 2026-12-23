/** GitHub Pages serves the site from /<repository name>/. `next dev` uses the same path. */
export const BASE = "/search-expert-roadmap";
export const API = process.env.NEXT_PUBLIC_GITHUB_API ?? "https://api.github.com";
