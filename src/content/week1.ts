// Quiz options: the first one is always correct. The page shuffles them.
// [[id]] links to a source in sources.ts. {{id}} inserts a diagram from diagrams.ts.
import type { Lesson } from "./types.ts";

export const week1: Lesson[] = [
{ id: "d01", week: 1, title: "What SEO, GEO and AEO mean today", covers: "What is SEO, GEO, AEO; AI Overviews; AI Mode; ChatGPT Search",
  goal: "Explain the three terms to a business owner in under a minute, and say which parts overlap.",
  body: `
<h2>Three names, one job</h2>
<p>All three are about being found when someone asks a question.</p>
<ul>
<li><b>SEO</b> (search engine optimization) helps a page get found and ranked in search results. The win is a visit.</li>
<li><b>AEO</b> (answer engine optimization) helps your page be the source of a direct answer. The win is being quoted or linked in that answer.</li>
<li><b>GEO</b> (generative engine optimization) helps your brand and pages appear inside AI-written answers, such as those in ChatGPT, Google AI Mode or Perplexity. The win is being named, linked or recommended.</li>
</ul>
<p>AEO and GEO are used loosely, and many people swap them. Don't argue about the words with clients. Ask which screen they want to appear on.</p>
{{umbrella}}
<h2>What Google says</h2>
<p>Google's own guide says its AI features run on its core Search ranking systems, and that work sold as "AEO" or "GEO" is still SEO from its point of view [[gaiguide]]. To appear in Google's AI answers, a page must be indexed, allowed to show a snippet, and not opted out in Search Console [[gaiguide]].</p>
<p>That statement covers Google only. ChatGPT, Bing, Claude and Perplexity run their own systems and their own crawlers. You will learn where they differ in week 4.</p>
<h2>How big is AI search?</h2>
<p>It is growing fast from a small base. Across 101,574 websites, AI platforms sent 1.18% of visits in November 2026, up from 0.32% a year earlier. Organic search still sent 37.6% [[seranking]]. That is about 32 search visits for each AI visit.</p>
<p>Visits understate the effect, though. Many people read an AI answer and never click. Google says AI Mode has passed one billion monthly users [[io26]].</p>
<h2>What this means for you</h2>
<p>Learn SEO first, because the AI layers stand on it. Then learn what each AI product does differently. Anyone who sells GEO as a complete replacement for SEO is selling a label.</p>`,
  right: ["Ahrefs measured before it bragged", `In June 2025 Ahrefs reported that AI search brought 0.5% of its visits and 12.1% of its signups [[ahconv]]. It published its own numbers and its method. It is one software company with a famous brand, so treat it as a sign that AI visitors can be valuable, not as a benchmark for a dental clinic.`],
  wrong: ["Selling AI search as a separate magic service", `Google warns site owners about services that promise improvements for "AEO" or "GEO", and says third-party tools have no access to its internal ranking data [[gthird]]. If a pitch claims Google approval or a guaranteed citation, it is wrong.`],
  tasks: ["Search one question your customers ask in Google, Google AI Mode, ChatGPT and Perplexity. Take a screenshot of each.", "For each screenshot, count the links and note which businesses are named.", "Write your own one-minute explanation of SEO, AEO and GEO for a shop owner. Say it aloud once."],
  save: "Paste your one-minute explanation, and what surprised you in the four screenshots.",
  quiz: [
    ["Which statement matches Google's own guide?", ["Its AI features run on its core Search ranking systems", "AI features use a separate index that needs a special file", "AEO replaced SEO in 2026", "Pages need AI-only schema to be used"], "Google says its AI features are rooted in core Search ranking, so normal SEO work still applies."],
    ["About what share of visits came from AI platforms in the November 2026 study of 101,574 sites?", ["1.18%", "11.8%", "25%", "0.02%"], "It was 1.18%. The 0.02% figure was for 2024."],
    ["A client asks for GEO. What is the best first question?", ["Which screens do you want to appear on, and for which questions?", "Which AI tools have you already paid to be listed in, and since when?", "How many articles a week can we publish for you with AI?", "Do you already have an llms.txt file on your website?"], "The label matters less than the place and the question."],
    ["Why do visits understate the influence of AI answers?", ["Many people read the answer and never click", "Analytics tools are not allowed to record AI traffic", "AI answers never contain links to the sites they use", "Every AI visit is counted twice in the reports"], "An answer can shape a decision without producing a visit."]
  ],
  read: ["gaiguide", "gstart", "roadmap"] },

{ id: "d02", week: 1, title: "How a search engine works", covers: "How search engines work; crawling; indexing; ranking",
  goal: "Trace a page from first discovery to the results page, and name the step where it is stuck.",
  body: `
<h2>Five steps, in order</h2>
<p>Google describes its process as crawling, indexing and serving [[ghow]]. For fault-finding, it helps to split that into five steps.</p>
{{pipeline}}
<ol>
<li><b>Discover.</b> Google learns that a web address exists, mostly from links and sitemaps.</li>
<li><b>Crawl.</b> Googlebot requests the page. A robots.txt rule or a server error can stop it here.</li>
<li><b>Render.</b> Google runs the page's JavaScript in a browser and reads the finished HTML [[gjs]].</li>
<li><b>Index.</b> Google works out what the page is about, picks one main address among duplicates, and may store it. It doesn't promise to store every page [[ghow]].</li>
<li><b>Serve.</b> When someone searches, ranking systems choose and order results for that query, place, language and device.</li>
</ol>
<p>A page that fails at one step never reaches the next. No amount of better writing helps a page that Google can't crawl.</p>
<h2>What ranking looks at</h2>
<p>Google runs many ranking systems together. Its public list includes systems that understand meaning, systems that study links between pages (PageRank is still one of them), freshness systems, and systems that filter spam [[grank]].</p>
<p>Nobody outside Google has the weights. Any chart that says "links are 21% of the algorithm" is a survey or a guess.</p>
<h2>Core updates</h2>
<p>Several times a year Google makes broad changes called core updates. They don't target single sites [[gcore]]. In 2026 Google released core updates in March, May, November and December, plus several spam updates [[gstatus]]. The dashboard lists the December one under 24 November, but that was only the advance notice. It was released on 2 December and finished on 18 December [[decupdate]]. Wait at least a week after an update ends before you judge its effect. Google has also announced a core update for January 2027, without giving a day [[gstatus]]. If it starts during your 30 days, use it as live practice on day 20.</p>`,
  right: ["Fix the step that is broken", `If Search Console says "Discovered, currently not indexed", the page was found but not fetched. You would look at internal links and server capacity. If it says "Crawled, currently not indexed", Google saw the page and chose not to keep it. You would look at duplication and usefulness.`],
  wrong: ["LinkedIn vanished for ten hours", `In May 2020 the main LinkedIn pages dropped out of Google for about ten hours. The cause wasn't confirmed. The likely one, by outside analysis, was a removal request in Search Console, which hides pages without deleting them from the index. That would explain why everything came back at once [[linkedin]]. Know what a button does to indexing before you press it.`],
  tasks: ["Search Google for <code>site:</code> plus your own site's address. Note which pages appear.", "In Search Console, run URL Inspection on your home page. Note whether it is indexed, and which canonical Google picked. If Search Console isn't set up, set it up now with a free HTML tag.", "Pick any large website and find one page that isn't indexed. Guess which step it failed at.", "Verify your site in Bing Webmaster Tools, and add Google Analytics if you don't have it. Both need time to collect data before you use them on days 7, 23 and 27."],
  save: "List your pages and the step each one has reached.",
  quiz: [
    ["Put these in the right order.", ["Discover, crawl, render, index, serve", "Crawl, discover, index, render, serve", "Index, crawl, render, serve, discover", "Render, crawl, index, discover, serve"], "A page must be known, fetched and rendered before it can be stored and shown."],
    ["Search Console says \"Crawled, currently not indexed\". What does that tell you?", ["Google fetched the page and chose not to store it", "Google knows the address but has never visited the page", "robots.txt stopped Google from reading the page", "The page is stored, but it ranks below the first page"], "Google saw it, so look at value and duplication before crawling."],
    ["A blog says links are exactly 21% of Google's algorithm. What should you do?", ["Treat it as opinion, because Google doesn't publish weights", "Trust it if it comes from an agency that has run many tests", "Spend 21% of the budget on links until the number changes", "Check whether Bing uses the same share before you act"], "No outside party has access to the weights."],
    ["What does a core update target?", ["The systems as a whole, not specific sites", "Sites that publish a lot of AI writing", "Small sites without a known brand", "Sites that Google has warned before"], "Google says core updates are broad and don't target particular sites or pages."]
  ],
  read: ["ghow", "grank", "gcore"] },

{ id: "d03", week: 1, title: "How AI answers are built", covers: "RAG; embeddings; vector, lexical and hybrid search; chunking; dense retrieval; query fan-out; training vs grounding",
  goal: "Draw the path from a user's question to an AI answer with links, from memory.",
  body: `
<h2>Two kinds of knowledge</h2>
<p>An AI model can answer from two places.</p>
<ul>
<li><b>Training:</b> what it absorbed before release. It is general, dated, and carries no links.</li>
<li><b>Grounding:</b> what it looks up while answering. It is fresh, and it can link to sources. Another name is retrieval-augmented generation, or RAG.</li>
</ul>
<p>Google says the two are completely independent and offers separate controls for each [[gcontrols]]. You can influence grounding by publishing and improving pages, but it takes patience. Ahrefs followed about 220,000 new pages for 220 days. ChatGPT cited 0.87% of them, and those took a median of 76 days [[ahcited]]. You can barely influence training, and not on any schedule you control.</p>
{{rag}}
<h2>Query fan-out</h2>
<p>The system rarely searches for the user's exact words. It writes several smaller searches and combines the results. Google calls this query fan-out [[gaiguide]]. In one test of 7,500 ChatGPT answers, only 0.2% of searches copied the question word for word. For questions about products and prices, the word it added most was "price", in 16% of answers [[ahcited]].</p>
<p>ChatGPT doesn't always search. In 66.6 million free, logged-out responses, 14.4% contained fan-out queries, with about 1.6 queries each [[ahfanout]]. Ahrefs warns that this isn't the same as the share that searched the web. Still, for many questions there may be no web page to win.</p>
<h2>How the lookup finds you</h2>
<ul>
<li><b>Lexical search</b> matches words. It is good for names, codes and prices.</li>
<li><b>Vector search</b> matches meaning. Text is turned into lists of numbers called <b>embeddings</b>, and texts with similar meaning sit close together. Another name is dense retrieval.</li>
<li><b>Hybrid search</b> uses both, then a stronger model re-orders the best candidates.</li>
<li><b>Chunking</b> means splitting a page into passages before turning them into embeddings.</li>
</ul>
{{hybrid}}
<p>You may read that you must write in "chunks" for AI. Google says you don't need to for its features [[gaiguide]]. A clear section with a heading that says what it covers helps readers anyway, so do it for them.</p>
<h2>Four stages in Google's version</h2>
<p>Google describes four stages for links in its AI answers: ranked results, related searches from the fan-out, grounding and checking, and then display, where it balances relevance with layout and a mix of sources [[gattr]]. So you can rank well and still not be shown, because the last stage wants variety.</p>`,
  right: ["Covering the question behind the question", `For "How much does a Sling cost per month?", ChatGPT searched for "Sling TV monthly price 2026 plans" [[ahcited]]. A page with a clear plan table, a date and the word "price" matches that search. Think about the search the machine would write.`],
  wrong: ["Making one page for every fan-out query", `Google's guide says building pages for every query variation mainly to manipulate results breaks its scaled content abuse policy [[gaiguide]]. One strong page that covers the topic beats forty thin ones.`],
  tasks: ["Draw the question-to-answer path on paper without looking. Then compare it with the diagram.", "Ask ChatGPT a buying question with search turned on. Open the sources and write down the searches you think it ran.", "Write five searches an AI might run for: \"Is it worth paying for an SEO audit for a small clinic?\""],
  save: "Your five fan-out searches, and which of them your site could answer today.",
  quiz: [
    ["What does grounding mean?", ["Looking up current information while answering", "Training a new model on a website's pages", "Blocking crawlers from a page's content", "Checking a finished answer by hand"], "Grounding happens after training, at the moment of the question."],
    ["What is query fan-out?", ["One question becomes several smaller searches", "One search is shown to several users at the same time", "Your page is copied to several servers around the world", "One advert is shown on several partner sites"], "The system writes its own searches, then combines what it finds."],
    ["A user searches for product code \"XR-2041-B\". Which method is most likely to find the exact match?", ["Lexical search", "Vector search only", "Chunking", "Training data"], "Exact words and codes are where word matching is strongest."],
    ["Your page ranks third but isn't linked in the AI answer. Which explanation fits Google's description?", ["The display stage also weighs layout and a mix of sources", "Only the top two results are ever eligible for a link", "The page is missing an llms.txt file that lists it for AI tools", "Google only links to sites that also buy adverts"], "Ranking is the first of four stages, not the last."]
  ],
  read: ["gattr", "ahfanout", "gcontrols"] },

{ id: "d04", week: 1, title: "Search intent and the results page", covers: "Search intent; multi-step AI intent; personalization; zero-click results",
  goal: "Look at a query and predict what kind of page can win it, and whether a click is likely.",
  body: `
<h2>Four kinds of intent</h2>
<ul>
<li><b>Learn:</b> "what is an SEO audit". The searcher wants an explanation.</li>
<li><b>Compare:</b> "best SEO audit service for clinics". They are building a shortlist.</li>
<li><b>Buy or act:</b> "book SEO audit". They are ready.</li>
<li><b>Go:</b> "Search Console login". They want one known site.</li>
</ul>
<p>Most tools use other names: learn is informational, compare is commercial, buy is transactional and go is navigational. In the study below, a comparison means wording such as "X vs Y", which Seer counts as informational.</p>
<p>The fastest way to read intent is to look at what already ranks. If all ten results are comparison lists, your sales page won't win that query. The results page shows you what Google believes people want.</p>
<h2>Intent decides whether AI answers appear</h2>
<p>Seer studied 53 brands and found AI Overviews on 36% of informational queries, 8% of commercial ones and 5% of transactional ones. Among the informational queries, comparisons such as "X vs Y" triggered them most, at 95.4% (267 of 280) [[seer]].</p>
{{aiobyintent}}
<h2>What AI answers do to clicks</h2>
<p>Several studies agree on the direction and differ on the size.</p>
<ul>
<li><b>Pew</b> watched 900 US adults in March 2025. They clicked a normal result on 8% of visits with an AI summary, against 15% without one [[pew]].</li>
<li><b>Ahrefs</b> found that AI Overviews go with a 58% lower click rate for position one, using December 2025 data [[ahctr]]. The baseline is an estimate.</li>
<li><b>Agarwal and Sen</b> ran a randomized experiment, the strongest design of the three. AI Overviews cut organic clicks by about 40% on the queries where they appeared. The first draft said 38% [[rct]], and the authors' own article in August said 39.8% [[promarket]]. It is a working paper about people using Chrome on computers in the US.</li>
</ul>
<p>The practical reading: "learn" queries are the most exposed. "Buy" queries showed far fewer AI Overviews, at 5%, but they aren't safe, and informational "near me" queries showed one 76.9% of the time [[seer]]. Don't build a business on simple definitions.</p>
<h2>AI searches hold several intents at once</h2>
<p>Alphabet says AI Mode queries are three times longer than traditional ones [[q3call]]. "Plan a clinic website under £1,000 that ranks in Leeds" holds budget, place and goal in one line. Pages that state prices, places and limits clearly are easier to match to requests like that.</p>`,
  right: ["Matching the page to the demand", `Zapier built pages for each pair of apps it connects, such as one app with another. People were already searching for those pairs, and the product did what each page promised. Those pages brought about 16% of its organic traffic in Ahrefs' 2022 data [[zapier]].`],
  wrong: ["Chasing volume that has nothing to do with the product", `HubSpot's blog lost about 80% of its traffic from its peak. Part of that traffic came from topics far from its product, such as famous quotes. Its revenue still grew nearly 20% in 2025 [[hubspot]], which shows how little some of those visits were worth.`],
  tasks: ["Pick ten queries your buyers might type. Label each one learn, compare, buy or go.", "Search each one. Note whether an AI Overview appears and what type of page ranks first.", "Cross out every query where your kind of page doesn't fit the results."],
  save: "Your ten queries in a list: query, intent, AI Overview yes or no, page type that wins.",
  quiz: [
    ["All ten results for a query are comparison lists. You have a sales page. What is the smart move?", ["Create or get into a comparison, or pick another query", "Add the keyword to your sales page until it matches the results", "Buy links to the sales page so that it passes the lists", "Add FAQ schema so that the sales page looks like a list"], "The results show what searchers want. A sales page is the wrong type."],
    ["Which study used a randomized experiment?", ["Agarwal and Sen", "Ahrefs, position one clicks", "Seer, 53 brands", "Pew, browsing panel"], "Random assignment supports a cause-and-effect claim better than comparing two groups of keywords."],
    ["In Seer's data, which wording triggered AI Overviews most?", ["Wording such as X vs Y", "Wording such as buy or book", "The name of one known site", "Wording such as best or top"], "Among informational queries, comparisons triggered them 95.4% of the time."],
    ["Which query is most likely to still produce a click?", ["\"book emergency plumber near me\"", "\"what does the abbreviation SEO stand for\"", "\"how many grams are there in one ounce\"", "\"capital city of Peru\""], "The searcher must act somewhere. The others are answered on the page."]
  ],
  read: ["pew", "seer", "rct"] },

{ id: "d05", week: 1, title: "Keyword and question research", covers: "Keyword research; question mining; topic selection",
  goal: "Build a list of 30 buyer questions with evidence that people ask them.",
  body: `
<h2>Start from buyers, not tools</h2>
<p>Tools show what is searched. Buyers tell you what matters. Good sources, in the order I would use them:</p>
<ol>
<li>Your own emails, calls and chats with prospects.</li>
<li>Reviews of competitors, especially the three-star ones.</li>
<li>Reddit and Facebook groups where your buyers complain.</li>
<li>Google's autocomplete, "People also ask" and related searches.</li>
<li>Search Console, for queries you already appear for.</li>
<li>Google Trends, for direction and season.</li>
</ol>
<h2>Judge each question with four checks</h2>
{{kwscore}}
<ul>
<li><b>Demand:</b> is there proof that people ask it?</li>
<li><b>Value:</b> would the asker plausibly pay you?</li>
<li><b>Fit:</b> can you answer from first-hand knowledge?</li>
<li><b>Chance:</b> are the current winners beatable by a small site?</li>
</ul>
<p>Score each from 0 to 2. Work on the highest totals first. A question with no search volume can still be worth a page if every buyer asks it.</p>
<h2>Search volume is an estimate</h2>
<p>Tool volumes come from samples and models. Use them to compare two keywords, not to forecast visits. Google says third-party tools have no access to its internal data [[gthird]].</p>
<h2>Prompts are not keywords</h2>
<p>People give AI tools longer requests with more context. There is no official public list of ChatGPT prompts with volumes, so any "prompt volume" number is a model. Write 20 prompts the way your buyer would speak. Include their business type, place and budget. You will reuse this set on day 28 to measure AI answers.</p>`,
  right: ["Answering the exact problem in the buyer's words", `Made-up example. A page titled "What does a website audit include, and what does it cost?" mirrors how a small business owner asks. It gives the price, a sample and the limits. Ahrefs found that pages ChatGPT cites tend to have titles closer in meaning to the question [[ahcited]].`],
  wrong: ["Targeting \"SEO\" because it has the most volume", `A new site can't win that word, and the person typing it might want a definition, a course or a job. High volume with unclear intent is the classic beginner trap.`],
  tasks: ["Collect 30 questions from at least three of the sources above. Note where each came from.", "Score each one from 0 to 8 with the four checks.", "Write your 20-prompt set in natural language. Leave your brand name out of at least 15 of them.", "Find the gap: list ten questions that two competitors answer on their sites and you don't."],
  save: "Your top 10 questions with scores, and the 20 prompts. You will use five of the prompts on day 7 and all 20 on day 28.",
  quiz: [
    ["What is tool search volume good for?", ["Comparing keywords with each other", "Forecasting how many visits you will get", "Proving that people intend to buy", "Measuring how often people ask ChatGPT"], "Volumes are modelled estimates."],
    ["Which source usually shows buying problems most directly?", ["Conversations with prospects", "A list of high-volume keywords", "A competitor's meta tags", "Domain rating"], "Buyers say what they worry about, in their own words."],
    ["Someone sells you a report of exact monthly ChatGPT prompt volumes. What is it?", ["A model or estimate, because no official list is public", "Official data that OpenAI shares with its partners each month", "Search Console data under another name", "A legal record that every AI company has to publish"], "Ask how the figure was made before you rely on it."],
    ["A question has zero reported volume, but every prospect asks it. What should you do?", ["Answer it on your site anyway", "Ignore it until a tool shows volume", "Use it in ads, but keep it off the site", "Replace it with a similar busy keyword"], "It helps sales, and tools often miss rare questions."]
  ],
  read: ["ahkw", "trends", "learningseo"] },

{ id: "d06", week: 1, title: "Telling evidence from hype", covers: "Judging SEO claims, tools and studies",
  goal: "Rate any SEO or GEO claim in two minutes and explain the rating.",
  body: `
<h2>How to check a claim</h2>
<p>The field is full of confident claims, many of them from people selling something. Your edge is knowing what is proven, what is likely and what is made up.</p>
{{ladder}}
<h2>Four questions for any claim</h2>
<ol>
<li><b>Who says so?</b> The platform itself, an independent study, or a vendor?</li>
<li><b>How do they know?</b> Look for the sample, the dates and the method.</li>
<li><b>Correlation or cause?</b> Did they change one thing and compare, or only notice two things together?</li>
<li><b>Which engine, and when?</b> A Google fact isn't a ChatGPT fact. A 2024 finding may be dead.</li>
</ol>
<h2>Worked example: schema and AI citations</h2>
<p>You will often read that pages with schema get cited more. It is true that about 53% of AI-cited pages have schema. Ahrefs then tested it. It tracked 1,885 pages that added schema against 4,000 matched pages that didn't. ChatGPT and AI Mode citations moved by about 2%, which could be chance, and AI Overview citations fell by 4.6% [[ahschema]]. Good sites tend to have schema, so the 53% doesn't show that schema earns citations. The test only covered pages that were already cited often, for 30 days, so it can't say what schema does for a page that AI tools haven't found yet.</p>
<h2>Common claims, rated</h2>
<div class="scroll"><table>
<thead><tr><th>Claim</th><th>Rating</th><th>Why</th></tr></thead>
<tbody>
<tr><td>You need llms.txt</td><td>No</td><td>Google says it isn't needed [[gaiguide]]. In a study of 137,000 sites, 97% of these files got no requests in a month [[ahllms]].</td></tr>
<tr><td>Write in chunks for AI</td><td>Not for Google</td><td>Google says it isn't needed [[gaiguide]].</td></tr>
<tr><td>Answer in the first line to get cited</td><td>Weak</td><td>Cited and skipped pages looked almost the same on this in ChatGPT [[ahcited]]. Do it for readers.</td></tr>
<tr><td>Give the page a clear answer to the question</td><td>Good support</td><td>54% of cited pages had one, against 22% of skipped pages [[ahcited]].</td></tr>
<tr><td>Brand mentions raise AI visibility</td><td>Likely, not proven</td><td>Strong correlation across 10,000 brands, and Ahrefs says it can't claim a cause [[ahmention]].</td></tr>
<tr><td>GEO tactics raise visibility 40%</td><td>Misquoted</td><td>The 40% is the best result on the authors' own benchmark. A smaller test on Perplexity found up to 37% [[geo]].</td></tr>
</tbody></table></div>`,
  right: ["Correcting yourself in public", `Ahrefs first wrote that 14.4% of ChatGPT responses searched the web. It later corrected the wording to "contained fan-out queries" and said so on the page [[ahfanout]]. Trust sources that show their corrections.`],
  wrong: ["Quoting a number that lost its meaning", `One news article gave the randomized study's result as a change of 39.8 percentage points [[techtimes]]. The authors reported a relative drop of 39.8 percent [[promarket]]. If clicks fall from 10 to 6 per 100, that is 40% but only 4 points. In that case, mixing them up makes the finding look ten times bigger.`],
  tasks: ["Find three SEO or GEO claims on LinkedIn, X or YouTube. Rate each with the four questions.", "Rewrite one of them so that it is accurate.", "Check your own site for any claim you couldn't defend. Fix the wording."],
  save: "Three claims, your rating, and the honest version of one.",
  quiz: [
    ["Clicks fall from 10 per 100 searches to 6 per 100. Which description is right?", ["Down 40%, or 4 percentage points", "Down 40 percentage points, or 4%", "Down 4%, or 40 percentage points", "Down 60%, or 6 percentage points"], "Relative change is 4 out of 10. The point change is 10 minus 6."],
    ["53% of cited pages have schema. What does that prove about schema causing citations?", ["Nothing on its own", "Schema doubles citations", "Schema is required", "Schema harms citations"], "Good sites may simply be more likely to have it. The matched test found almost no change."],
    ["Which is the strongest evidence that a tactic works?", ["A controlled test with a comparison group", "A detailed vendor case study with one happy client", "A poll in which most experts agree that it works", "A viral post with a screenshot of the traffic graph"], "Only the test rules out that something else changed."],
    ["The GEO paper's 40% figure applies to what?", ["The authors' own benchmark", "Every answer that ChatGPT gives", "Google's AI Overviews in 2026", "Bing Copilot in the United States"], "A separate, smaller test on Perplexity gave up to 37%."]
  ],
  read: ["ahschema", "geo", "gthird"] },

{ id: "d07", week: 1, review: true, title: "Review 1: record your starting point", covers: "Review of days 1 to 6; baseline",
  goal: "Prove progress later, using a dated baseline for your own site.",
  body: `
<h2>Why a baseline matters</h2>
<p>Without a "before", you can't show an "after". This applies to your own learning and to every client you take on.</p>
{{baseline}}
<h2>What to record today</h2>
<div class="scroll"><table>
<thead><tr><th>Measure</th><th>Where to find it</th></tr></thead>
<tbody>
<tr><td>Pages indexed</td><td>Search Console, Pages report</td></tr>
<tr><td>Clicks and impressions, last 28 days</td><td>Search Console, Performance report</td></tr>
<tr><td>AI clicks and impressions</td><td>Search Console, Generative AI performance report. It covers AI Overviews and AI Mode, and leaves out the Gemini app [[gaiperf]].</td></tr>
<tr><td>Visits from AI tools</td><td>Google Analytics, "AI Assistant" channel, if you have it installed [[gachan]]</td></tr>
<tr><td>Speed</td><td>PageSpeed Insights, the mobile performance score. Day 11 covers the numbers behind it. [[psi]]</td></tr>
<tr><td>Named in AI answers</td><td>Run five of your 20 prompts by hand and count</td></tr>
</tbody></table></div>
<p>A new site will show zeros, and the Generative AI report may not appear at all yet [[gaiperf]]. That is a fine baseline. Write the zeros down.</p>
<h2>Say it back</h2>
<p>Explain these without notes: the five steps of search, training against grounding, query fan-out, the four intents, and the four evidence questions. If you get stuck on one, reopen that lesson.</p>`,
  right: ["Dating everything", `"On 30 December, 0 of 5 prompts named us" is useful in February. "We weren't really showing up" is not.`],
  wrong: ["Judging from one check", `Ahrefs tracked 37,500 AI citations. Between 50% and 83% were gone the next day, depending on the tool, and about three quarters of those came back within 20 days [[ahstable]]. One check is a snapshot, so record it as one.`],
  tasks: ["Fill in the baseline table for your site.", "Run five prompts in two AI tools and save the answers.", "Explain the five review topics aloud, without notes."],
  save: "Your baseline numbers with today's date.",
  quiz: [
    ["Which report shows clicks from Google's AI Overviews and AI Mode?", ["The Generative AI performance report in Search Console", "The Core Web Vitals report for mobile in Search Console", "The AI Assistant channel report in Google Analytics", "The interest over time chart in Google Trends"], "It covers both surfaces, but not the Gemini app."],
    ["You were cited yesterday and not today. What is the best reading?", ["Normal variation until it lasts for several days", "A penalty for something you changed on the page", "A sign that your schema stopped working yesterday", "Proof that a competitor has replaced you for good"], "Citations come and go daily. Look at several days."],
    ["What does an \"AI Assistant\" channel visit in Google Analytics leave out?", ["AI Overviews and AI Mode", "ChatGPT on a laptop", "Copilot and Gemini", "DeepSeek and Grok in a browser"], "Google's definition excludes them, so they stay under organic search."],
    ["What makes a baseline useful?", ["It is dated and can be repeated the same way", "It covers every keyword the business could ever want", "It is measured on your best day of the month", "It comes from a paid tool that clients recognize"], "You need to run the same check later and compare."]
  ],
  read: ["gscstart", "gaiperf", "ahstable"] }
];
