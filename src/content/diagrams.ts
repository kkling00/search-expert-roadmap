// Every diagram is an HTML string. SVGs use a 400-wide canvas so text stays readable on a phone.
const fig = (body: string, cap: string, cls = "") => `<figure class="fig ${cls}">${body}<figcaption>${cap}</figcaption></figure>`;
const svg = (h: number, label: string, body: string) => `<svg viewBox="0 0 400 ${h}" role="img" aria-label="${label}">${body}</svg>`;
const box = (x: number, y: number, w: number, h: number, text: string | string[], cls = "") => {
  const lines = [text].flat(), y0 = y + h / 2 - (lines.length - 1) * 8 + 4.5;
  return `<rect class="bx ${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>` +
    lines.map((l, i) => `<text class="${cls}t" x="${x + w / 2}" y="${y0 + i * 16}" text-anchor="middle">${l}</text>`).join("");
};
const txt = (x: number, y: number, s: string, cls = "", anchor = "middle") => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${s}</text>`;
const arr = (x1: number, y1: number, x2: number, y2: number, cls = "") => {
  const a = Math.atan2(y2 - y1, x2 - x1), p = (d: number, s: number) => `${(x2 - s * Math.cos(a + d)).toFixed(1)},${(y2 - s * Math.sin(a + d)).toFixed(1)}`;
  return `<line class="ln ${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><polygon class="ah" points="${x2},${y2} ${p(.42, 9)} ${p(-.42, 9)}"/>`;
};
const line = (x1: number, y1: number, x2: number, y2: number, cls = "") => `<line class="ln ${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
const flow = (steps: [string, string, 1?][], cap: string) => fig(`<ol class="flow">${steps.map(([t, s, hl]) => `<li${hl ? ' class="hl"' : ""}><b>${t}</b><span>${s}</span></li>`).join("")}</ol>`, cap);
// rows: [label, value, shown text, muted]. max sets the full width.
type Bar = [string, number, string, 1?];
export const bars = (rows: Bar[], max: number, cap: string) => fig(`<ul class="bars">${rows.map(([l, v, s, m]) => `<li title="${l}: ${s}"><span>${l}</span><i${m ? ' class="m"' : ""} style="--w:${(v / max * 100).toFixed(1)}%"></i><b>${s}</b></li>`).join("")}</ul>`, cap);
const cards = (items: [string, string][], cap: string, cls = "") => fig(`<div class="trio ${cls}">${items.map(([t, s]) => `<div><b>${t}</b><p>${s}</p></div>`).join("")}</div>`, cap);
const steps = (items: [string, string][], cap: string) => fig(`<ol class="stairs">${items.map(([t, s]) => `<li><b>${t}</b><span>${s}</span></li>`).join("")}</ol>`, cap);

export const DIAGRAMS: Record<string, string> = {
  umbrella: fig(svg(250, "SEO is the base. AEO and GEO sit on top and share it.",
    box(20, 170, 360, 62, ["SEO: found, read, trusted", "Crawling, indexing, content, links"], "hl") +
    box(20, 70, 170, 62, ["AEO", "Be the quoted answer"]) + box(210, 70, 170, 62, ["GEO", "Be named by AI"]) +
    arr(105, 170, 105, 134) + arr(295, 170, 295, 134) +
    txt(105, 50, "Snippets, AI Overviews") + txt(295, 50, "ChatGPT, AI Mode") + txt(200, 20, "Where it shows", "b")),
    "AEO and GEO stand on SEO. If the base is broken, the top has nothing to stand on."),

  pipeline: flow([["Discover", "Links and sitemaps"], ["Crawl", "The bot fetches the page"], ["Render", "JavaScript runs"], ["Index", "Understood and stored"], ["Serve", "Ranked for a query", 1]],
    "A page has to pass every step. Find the first one that fails and fix that."),

  rag: flow([["Question", "\"Best audit for my clinic?\""], ["Fan-out", "Several smaller searches"], ["Retrieve", "Pages are found in an index"], ["Read", "Useful passages are picked"], ["Answer", "Text with some links", 1]],
    "Grounding, also called RAG. Many pages are found, fewer are read, and only some are linked."),

  hybrid: fig(svg(250, "Lexical and vector search run side by side, then a re-ranker orders the results",
    box(130, 10, 140, 36, "The search") + arr(170, 46, 95, 80) + arr(230, 46, 305, 80) +
    box(15, 82, 160, 52, ["Lexical", "Same words"]) + box(225, 82, 160, 52, ["Vector", "Same meaning"]) +
    arr(95, 134, 170, 168) + arr(305, 134, 230, 168) + box(110, 170, 180, 34, "Best of both, re-ordered") + arr(200, 204, 200, 226) + txt(200, 243, "Shortlist for the answer", "b")),
    "Hybrid search. Clear wording helps the left side, and covering the topic properly helps the right."),

  aiobyintent: bars([["Comparison", 95.4, "95.4%"], ["Informational", 36, "36%"], ["Commercial", 8, "8%"], ["Transactional", 5, "5%"]], 100,
    "How often an AI Overview appeared, by type of query. The first bar is a subset of the informational queries. Source: [[seer]]"),

  kwscore: cards([["Demand", "Do people ask it?"], ["Value", "Would they pay?"], ["Fit", "Do you know it first-hand?"], ["Chance", "Can you beat page one?"]], "Give each check 0, 1 or 2. Start with questions that score 6 or more.", "four"),

  ladder: steps([["Official documentation", "The platform says it about itself"], ["Controlled test", "One change, with a comparison group"], ["Large study", "Shows patterns, not causes"], ["Case study", "One site, often picked because it worked"], ["Opinion", "May be right, but nobody checked"]],
    "Evidence ladder, strongest at the top. Say which step a claim stands on."),

  baseline: flow([["Measure", "Write it down with the date"], ["Work", "Change something"], ["Measure again", "Same steps, same tools"], ["Compare", "Now you have proof", 1]], "Skip the first step and the last one can never happen."),

  bots: cards([["Search bot", "Builds the index that answers use. Block it and that product can't use your pages."], ["Training bot", "Collects text to teach models. Blocking it is the owner's choice."], ["User bot", "Fetches one page because a person asked. It may ignore robots.txt."]], "Ask \"which job?\" before you block anything."),

  structure: fig(svg(255, "Home links to section pages, which link to detail pages. One orphan page has no links.",
    box(150, 8, 100, 34, "Home", "hl") + line(200, 42, 70, 88) + line(200, 42, 200, 88) + line(200, 42, 330, 88) +
    box(15, 88, 110, 34, "Services") + box(145, 88, 110, 34, "Guides") + box(275, 88, 110, 34, "About") +
    line(70, 122, 45, 168) + line(70, 122, 115, 168) + line(200, 122, 200, 168) +
    box(5, 168, 74, 34, "Audit") + box(88, 168, 74, 34, "Fixes") + box(171, 168, 74, 34, "Costs") + line(162, 185, 171, 185) +
    box(290, 168, 95, 34, "Old offer", "dash") + txt(337, 222, "Orphan: no links", "s") + txt(337, 239, "lead here", "s")),
    "Every important page is within three clicks of home, and related pages link sideways."),

  jsrender: fig(svg(225, "The same page as raw HTML with no content, and after JavaScript with content",
    txt(95, 18, "Raw HTML", "b") + box(10, 28, 170, 130, "", "") + txt(95, 85, "&lt;div id=\"root\"&gt;", "c") + txt(95, 103, "&lt;/div&gt;", "c") +
    txt(305, 18, "After JavaScript", "b") + box(220, 28, 170, 130, "", "") + txt(305, 58, "SEO audit, US$99", "b") + txt(305, 82, "Delivered in 3 days") + txt(305, 104, "Sample report") + txt(305, 126, "Questions") +
    arr(182, 93, 217, 93) + txt(95, 180, "What many AI bots see", "s") + txt(305, 180, "What people and", "s") + txt(305, 196, "Google see", "s")),
    "If the price isn't in the raw HTML, some engines will never know it."),

  cwv: fig(`<div class="scales">${[["LCP", "Main content shows", "2.5 s", "4 s"], ["INP", "Page reacts to a tap", "200 ms", "500 ms"], ["CLS", "Page jumps around", "0.1", "0.25"]].map(([n, d, g, p]) =>
    `<div><b>${n}</b><span>${d}</span><div class="scale"><i>Good</i><i>Needs work</i><i>Poor</i></div><div class="ticks"><span>${g}</span><span>${p}</span></div></div>`).join("")}</div>`,
    "The three Core Web Vitals and their limits. Lower is better for all three. Source: [[cwvlim]]"),

  anatomy: fig(svg(290, "Parts of a page: title, main heading, short answer, details, image, internal links",
    box(10, 8, 230, 34, "Title: shown in results", "hl") + `<rect class="bx" x="10" y="50" width="230" height="230" rx="6"/>` +
    txt(24, 76, "Main heading", "b", "start") + `<rect class="soft" x="24" y="88" width="202" height="38" rx="4"/>` + txt(32, 112, "Short answer", "", "start") +
    line(24, 146, 226, 146, "f") + line(24, 160, 200, 160, "f") + `<rect class="soft" x="24" y="176" width="202" height="46" rx="4"/>` + txt(125, 204, "Image with alt text") +
    txt(24, 250, "Links to related pages", "u", "start") +
    txt(256, 30, "Earns the click", "s", "start") + txt(256, 76, "Agrees with the title", "s", "start") + txt(256, 112, "Helps in ten seconds", "s", "start") + txt(256, 156, "Proof and detail", "s", "start") + txt(256, 204, "Describe the picture", "s", "start") + txt(256, 250, "Next step", "s", "start")),
    "Each part has one job."),

  entity: fig(svg(240, "One business connected to its name, address, profiles and reviews",
    line(200, 120, 75, 45) + line(200, 120, 325, 45) + line(200, 120, 75, 195) + line(200, 120, 325, 195) +
    box(135, 95, 130, 50, ["Your business", "one entity"], "hl") + box(10, 20, 130, 44, ["Your website", "same name"]) + box(260, 20, 130, 44, ["Google profile", "same address"]) + box(10, 176, 130, 44, ["LinkedIn", "same description"]) + box(260, 176, 130, 44, ["Reviews, press", "same name"])),
    "When every source agrees, an engine can be confident they all describe one thing."),

  triage: steps([["Can it be reached?", "Status codes, robots.txt, firewall"], ["Can it be indexed?", "noindex, canonical, raw HTML"], ["Does it answer a buyer's question?", "Intent, content, title"], ["Can people and bots find their way?", "Links, structure, sitemap"], ["Is it pleasant to use?", "Speed, mobile, layout"]],
    "Audit from the top down. Stop at the first level that fails, and fix it before you polish the next."),

  infogain: fig(svg(220, "What everyone already says, and the part only you can add",
    `<circle class="bx" cx="155" cy="105" r="92"/><circle class="hlc" cx="268" cy="105" r="72"/>` +
    txt(118, 85, "What the top", "") + txt(118, 103, "five results", "") + txt(118, 121, "already say", "") + txt(283, 90, "Your tests,", "hlt") + txt(283, 108, "photos, prices", "hlt") + txt(283, 126, "and mistakes", "hlt") + txt(200, 214, "Only the filled part gives anyone a reason to choose you", "s")),
    "Information gain is the part of your page that didn't exist before you wrote it."),

  citedfactors: bars([["Has a clear answer: cited", 54, "54%"], ["Has a clear answer: skipped", 22, "22%", 1], ["Dated in last 12 months: cited", 64, "64%"], ["Dated in last 12 months: skipped", 50, "50%", 1], ["Section opens with answer: cited", 75, "75%"], ["Section opens with answer: skipped", 75, "75%", 1]], 100,
    "Pages ChatGPT cited against pages it found but skipped (grey). Source: [[ahcited]]"),

  answerpage: steps([["The question as the title", "In the words your buyer uses"], ["The short answer", "One or two sentences that stand alone"], ["The proof", "Numbers, screenshots, a table"], ["Limits and exceptions", "When the answer is different"], ["Who wrote it, and when", "Name, experience, honest date"], ["What to do next", "One clear step"]],
    "A layout for people in a hurry. It happens to suit machines as well."),

  cluster: fig(svg(260, "A main page in the centre linked with five supporting questions",
    [[200, 32], [345, 95], [300, 222], [100, 222], [55, 95]].map(([x, y]) => line(200, 130, x, y)).join("") +
    box(130, 105, 140, 50, ["SEO audits", "main page"], "hl") + box(140, 14, 120, 36, "What does it cost?") + box(288, 77, 108, 36, "How long?") + box(240, 204, 120, 36, "See a sample") + box(40, 204, 120, 36, "Do it yourself?") + box(4, 77, 108, 36, "What's in it?")),
    "One topic, one main page, and one page for each separate question. Links run both ways."),

  linkvalue: cards([["Relevant", "The site covers your subject or your area"], ["Earned", "An editor chose to link"], ["Used", "People click it"]], "If a link has all three, you would want it even if Google didn't exist."),

  mentions: bars([["Reddit", .75, "0.75"], ["Web pages", .70, "0.70"], ["News articles", .67, "0.67"], ["YouTube", .64, "0.64"], ["TikTok", .60, "0.60"]], 1,
    "Correlation between brand mentions in each place and mentions in AI answers. 1 would be a perfect match. It doesn't show cause. Source: [[ahmention]]"),

  dropcheck: steps([["Is the data right?", "Tracking changed? Same days compared? Season?"], ["Is the site working?", "Down, blocked, noindexed, or redirected wrongly?"], ["Is there a message?", "Manual action or security issue in Search Console"], ["Which numbers moved?", "Impressions, position, or only clicks?"], ["Does the date match an update?", "Compare with the Search Status Dashboard"], ["Only then: is the content weaker?", "Compare honestly with who replaced you"]],
    "Go through a traffic drop in this order. Most wrong diagnoses skip straight to the last step."),

  shipcheck: steps([["True", "Every fact has a source or your own proof"], ["Useful", "The answer is found in ten seconds"], ["Original", "At least one thing nobody else has"], ["Reachable", "Linked, indexable, in the raw HTML"], ["Clear", "Title, date, author, next step"]], "If one fails, fix it before you publish."),

  gates: flow([["Asked", "A person asks a question"], ["Searched", "Only some questions trigger this"], ["Gate 1: found", "Your page is in the results"], ["Gate 2: chosen", "Your page answers it well"], ["Cited", "Your link is shown", 1]], "Work out which gate you fail at. Failing gate 1 is an access or ranking problem. Failing gate 2 is a content problem."),

  overlap: bars([["July 2025", 76, "~76%"], ["2026 update", 37.9, "37.9%"]], 100, "Share of AI Overview citations that also ranked in Google's top 10 for the same query. Ahrefs changed its method between the two, so read it as a direction. Source: [[ahtop10]]"),

  local: cards([["Relevance", "Does the profile match the search?"], ["Distance", "How near is the searcher?"], ["Prominence", "How well known and well reviewed?"]], "Google's three local factors. You control the first, not the second, and you earn the third. Source: [[glocal]]"),

  agents: cards([["Screenshot", "It looks at the picture of the page. Slow and costly."], ["HTML", "It reads the code. Clear structure helps."], ["Accessibility tree", "It reads names and roles, as a screen reader does."]], "Three ways an agent sees your site. Source: [[agentux]]"),

  threeq: flow([["Match", "Do your words fit the search?"], ["Appeal", "Does your listing win the click?"], ["Satisfy", "Are people glad they chose it?", 1]], "The platform names the signals differently, but it is always asking these three questions."),

  funnel: steps([["Shown", "Impressions, and answers that name you"], ["Visited", "Clicks from search and from AI tools"], ["Contacted", "Calls, forms and messages"], ["Paid", "Sales and repeat customers"]], "The lower the number sits, the more it matters to the owner. Report the bottom first."),

  stability: bars([["AI Overviews", 50, "50%"], ["AI Mode", 58, "58%"], ["ChatGPT", 59, "59%"], ["Gemini", 81, "81%"], ["Copilot", 83, "83%"]], 100, "Share of cited websites that were gone the next day. Gemini and Copilot look worse partly because over half of their answers cite nobody. About three quarters of lost citations came back within 20 days. Source: [[ahstable]]"),

  testdesign: fig(svg(210, "In a split test the changed group rises while the unchanged group stays level",
    line(40, 170, 385, 170) + line(40, 20, 40, 170) + line(200, 20, 200, 170, "f") + txt(200, 188, "Change made", "s") +
    `<polyline class="pl" points="45,120 85,112 125,122 165,115 200,118 240,92 280,78 320,64 360,52"/><polyline class="pm" points="45,126 85,119 125,130 165,122 200,125 240,120 280,126 320,119 360,122"/>` +
    txt(355, 38, "Changed pages", "b", "end") + txt(355, 146, "Unchanged pages", "s", "end") + txt(212, 205, "Example shape, not measured data", "s")),
    "The gap between the lines is your effect. Without the lower line you would have to guess."),

  forces: cards([["Answers", "More questions end without a click"], ["Money", "Ads and buying move into the answer"], ["Rules", "Courts and regulators set limits, slowly"]], "Most news in this field is one of these three forces at work."),

  study: flow([["Question", "One thing you can count"], ["Sample", "30 to 50, chosen by a stated rule"], ["Check", "Same steps for each one"], ["Publish", "Findings, method, limits", 1]], "A small study with a clear method beats a large one that nobody can check."),

  path: flow([["Learner", "Can explain it"], ["Practitioner", "Can do it for a client", 1], ["Specialist", "Has repeated results"], ["Authority", "Others cite the findings"]], "Day 30 puts you at the start of the second step. The rest takes clients and published work.")
};
