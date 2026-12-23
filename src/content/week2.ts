import type { Lesson } from "./types.ts";

export const week2: Lesson[] = [
{ id: "d08", week: 2, title: "Crawlers, robots.txt and access", covers: "Robots.txt; search and AI crawlers; noindex; AI controls; machine-readable content",
  goal: "Read any robots.txt file and say which search and AI products can use the site.",
  body: `
<h2>Three jobs a bot can have</h2>
<p>AI companies now run separate bots for separate jobs. Mixing them up can block a product that you wanted to appear in.</p>
{{bots}}
<div class="scroll"><table>
<thead><tr><th>Bot</th><th>Job</th><th>If you block it</th></tr></thead>
<tbody>
<tr><td>OAI-SearchBot</td><td>ChatGPT search</td><td>Your site isn't shown in ChatGPT search answers, though a plain link may still appear [[oaibots]]</td></tr>
<tr><td>GPTBot</td><td>OpenAI training</td><td>You signal that your content shouldn't be used for training [[oaibots]]</td></tr>
<tr><td>ChatGPT-User</td><td>Fetches a page when a user asks</td><td>robots.txt may not apply [[oaibots]]</td></tr>
<tr><td>Claude-SearchBot</td><td>Claude search quality</td><td>May reduce your visibility in Claude's answers [[antbots]]</td></tr>
<tr><td>ClaudeBot</td><td>Anthropic training</td><td>You signal no training use [[antbots]]</td></tr>
<tr><td>PerplexityBot</td><td>Perplexity search</td><td>Your site may not appear in its results [[pplxbots]]</td></tr>
<tr><td>Googlebot</td><td>Google Search, including AI answers</td><td>Google can't read your pages, so its results and AI answers can't use what they say. A bare address may still be listed [[grobots]]</td></tr>
<tr><td>Google-Extended</td><td>A robots.txt word, not a bot. It covers training and grounding outside Search</td><td>No effect on Search ranking [[gcontrols]]</td></tr>
</tbody></table></div>
<h2>robots.txt does not remove a page from Google</h2>
<p>robots.txt controls crawling. A blocked address can still be listed if other sites link to it [[grobots]]. To keep a page out of results, use <code>noindex</code> and let Google crawl the page so that it can read the tag [[gnoindex]].</p>
<h2>How to read the file</h2>
<ul>
<li><code>User-agent</code> names a bot. Several names in a row share the rules below them.</li>
<li><code>Disallow: /search</code> blocks addresses on that site that start with /search. It has nothing to do with ChatGPT search.</li>
<li><code>Disallow: /</code> blocks the whole site.</li>
<li>A bot follows the group that names it, and ignores the <code>*</code> group.</li>
</ul>
<h2>Leaving Google's AI answers without leaving Google</h2>
<p>Search Console now has a Search generative AI control. It decides whether your content is used in or shown by AI Overviews and AI Mode. It doesn't affect training, and it isn't a ranking signal elsewhere in Search [[gcontrols]]. A business that wants customers should normally leave this open.</p>
<h2>Where files must live</h2>
<p>A robots.txt file only works at the root of a host. If your site sits in a subfolder of someone else's domain, you can't set it. GitHub Pages project sites are a special case: the file has to go in your separate <code>name.github.io</code> site, which serves the root of that address [[ghpages]]. That is one good reason to buy your own domain when the money allows.</p>
<h2>The hidden blocker</h2>
<p>A firewall or a service such as Cloudflare can refuse AI bots before they ever read robots.txt. Ahrefs found that 5.54% of about 140 million sites blocked OAI-SearchBot in robots.txt [[ahcited]]. Firewall blocks come on top of that.</p>`,
  right: ["Reuters decides bot by bot", `Read on 23 December 2026, the Reuters robots.txt lists the bots it accepts by name, including OAI-SearchBot and ChatGPT-User. It then blocks every bot it hasn't named, and GPTBot isn't on the list [[reutbots]]. So ChatGPT search may read most of the site, while OpenAI's training bot may not.<pre><code># Shortened, for reading only. Don't copy it:
# on its own it also blocks Googlebot.
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
Disallow: /search

# Block all other bots
User-agent: *
Disallow: /</code></pre>`],
  wrong: ["Blocking everything with \"AI\" in the name", `Copying a "block all AI bots" list also blocks the search bots. The owner then pays someone to find out why ChatGPT never mentions the business.`],
  tasks: ["Read robots.txt on five sites you know. For each, say whether ChatGPT search can use it.", "Check one site as a bot would: <code>curl -A \"OAI-SearchBot\" -I https://example.com/</code> (swap in the address). Run it again without <code>-A \"OAI-SearchBot\"</code> and compare the status codes. A 403 only for the bot name is a clue, not proof, because the site may be refusing a copy of the bot and still accept the genuine one.", "Write a robots.txt that blocks training but allows search. Check that Googlebot, Bingbot and OAI-SearchBot aren't blocked.", "Count the bots in a server access log, which is the server's list of every visit. If your host gives you one, save it as access.log and run <code>grep -oE \"Googlebot|OAI-SearchBot|GPTBot\" access.log | sort | uniq -c</code>. If not, save <a class=\"link\" href=\"https://raw.githubusercontent.com/elastic/examples/master/Common%20Data%20Formats/apache_logs/apache_logs\" target=\"_blank\" rel=\"noopener\">this 2015 sample</a> and use that. It has Googlebot but no AI bots. A bot's name can be copied, so a count isn't proof."],
  save: "Five sites with verdicts, and your robots.txt.",
  quiz: [
    ["A client wants out of AI training but wants to appear in ChatGPT search. What do you block?", ["GPTBot", "OAI-SearchBot", "Googlebot", "ChatGPT-User and OAI-SearchBot"], "GPTBot is for training. OAI-SearchBot is for search."],
    ["A page is blocked in robots.txt and has noindex. Why might it still be listed?", ["Google can't crawl it, so it never sees the noindex", "Google waits a full year before it acts on a noindex tag", "A block in robots.txt tells Google to keep the page listed", "The sitemap overrides both of them if it lists the page"], "Allow crawling so that the tag can be read."],
    ["What does Google-Extended affect?", ["Training and grounding outside Google Search", "Whether your pages can rank in normal Google Search", "Whether your pictures can appear in Google Images", "How quickly Googlebot crawls a large site"], "Google says it isn't a ranking signal."],
    ["robots.txt allows the bot, but the bot gets a 403 error. Where do you look?", ["The firewall or CDN bot rules", "The title and description tags", "The sitemap, which may be out of date", "The noindex tag"], "Something in front of the site is refusing the request."]
  ],
  read: ["oaibots", "gcontrols", "grobots", "gmeta"] },

{ id: "d09", week: 2, title: "Site structure and duplicates", covers: "Website architecture; URL structure; internal linking; crawl budget; canonicalization; pagination; faceted navigation; URL parameters; XML sitemaps",
  goal: "Sketch a site structure where every important page is easy to reach and has one address.",
  body: `
<h2>Links are the roads</h2>
<p>Google finds pages mainly by following links. A link must be an <code>&lt;a&gt;</code> element with an <code>href</code>. A button that runs JavaScript usually isn't followed [[glinks]]. A page with no links pointing to it is called an orphan.</p>
{{structure}}
<ul>
<li>Link to important pages from your menu, home page and related articles.</li>
<li>Use link text that describes the target: "SEO audit pricing", not "click here".</li>
<li>Keep addresses short, readable and stable: <code>/seo-audit/</code>, not <code>/p?id=83&amp;ref=2</code>.</li>
</ul>
<h2>One page, one address</h2>
<p>The same content often lives at several addresses: with and without <code>www</code>, with tracking tags, or sorted in different ways. Google groups them and picks one as the <b>canonical</b>. You can influence the choice. Redirects and <code>rel="canonical"</code> are strong signals, and being listed in the sitemap is a weak one [[gcanon]].</p>
<h2>Lists, filters and pages</h2>
<ul>
<li><b>Pagination:</b> give each page in a series its own address and link them with normal links. Google's crawlers don't click "load more" buttons [[gpaging]].</li>
<li><b>Filters</b> (also called faceted navigation) can create endless address combinations and waste crawling. Block the useless ones in robots.txt, or keep filters after a <code>#</code> [[gfacet]].</li>
</ul>
<h2>Crawl budget: usually not your problem</h2>
<p>Google's guide on it is for sites with over a million pages, or over 10,000 pages that change daily [[gbudget]]. If a consultant raises it for a 40-page clinic site, be suspicious.</p>
<h2>Sitemaps</h2>
<p>A sitemap lists the addresses you want indexed. Google says a site of about 500 pages or fewer that is well linked may not need one [[gsitemap]]. It costs nothing, so include it. List only live, indexable, canonical pages.</p>`,
  right: ["A clear path from home to detail", `Home links to Services. Services links to SEO Audit, Fixes and Monthly. Each of those links to a sample, the pricing and related questions. Everything sits within three clicks, and each page has a single address.`],
  wrong: ["Endless filter pages", `Made-up example. A shop with 200 products lets Google crawl every mix of size, colour, brand and sort order. That can become tens of thousands of near-identical pages, and Google warns that this slows discovery of the pages that matter [[gfacet]].`],
  tasks: ["Draw the current link map of your site. Mark any orphan page.", "Crawl your whole site with a free crawler, such as the free version of Screaming Frog. Note every broken link and redirect.", "Find one duplicate address on any big site and check its canonical tag in the page source."],
  save: "Your link map in words, the orphans you found, and what you will change.",
  quiz: [
    ["Which is the strongest pair of canonical signals?", ["A redirect and rel=canonical", "A sitemap and a meta description", "Heading text and alt text", "robots.txt and nofollow"], "Google calls these two strong, and sitemap inclusion weak."],
    ["Your products only load after a \"Load more\" button. What is the risk?", ["Google may never find the later products", "Google will treat the button as a spam trick", "Google will show the products without prices", "Google will list every product twice"], "Crawlers follow links and generally don't press buttons."],
    ["A 40-page site is told to buy crawl budget work. What do you say?", ["It isn't needed at that size", "It is urgent, because every site has a crawl budget", "It is worth it if the site also has a blog", "It is only needed for ChatGPT's crawler"], "Google's guide targets very large or very fast-changing sites."],
    ["Which link helps Google and readers most?", ["<a href=\"/pricing/\">SEO audit pricing</a>", "<a href=\"/pricing/\">click here</a>", "<span onclick=\"go()\">Pricing</span>", "<a>Pricing</a>"], "It has an address and describes the target."]
  ],
  read: ["glinks", "gcanon", "gfacet", "gurl"] },

{ id: "d10", week: 2, title: "JavaScript and what bots can see", covers: "Rendering and JavaScript SEO; machine-readable content",
  goal: "Prove whether a page's main content exists without JavaScript.",
  body: `
<h2>Your home advantage</h2>
<p>Frontend skills help here, because you can compare the page source with the finished page yourself.</p>
<h2>Two versions of every page</h2>
<p>The first is the raw HTML that the server sends. The second is the finished page after JavaScript has run. If your framework builds everything in the browser, the raw HTML can be nearly empty.</p>
{{jsrender}}
<h2>Who runs JavaScript?</h2>
<ul>
<li><b>Google</b> does. Pages with a 200 status go into a rendering queue, and Google indexes the rendered HTML. It still calls server-side or pre-rendering a great idea, because it is faster and not all bots run JavaScript [[gjs]].</li>
<li><b>Most AI crawlers</b> don't, according to Ahrefs. There are early signs that OpenAI is getting better at it, but OpenAI hasn't confirmed that [[ahcited]].</li>
</ul>
<p>The safe rule: put the main content, links, prices and headings in the HTML the server sends.</p>
<h2>Common faults</h2>
<ul>
<li>Pages addressed with <code>#</code>, which Google ignores for indexing. Use the History API and proper paths.</li>
<li>Missing pages that return status 200 with a "not found" message. Google calls these soft 404 errors.</li>
<li>Content that loads only after a click or scroll.</li>
<li>Script files blocked in robots.txt, which stops rendering.</li>
</ul>
<h2>Rendering choices</h2>
<div class="scroll"><table>
<thead><tr><th>Method</th><th>HTML has content?</th><th>Good for</th></tr></thead>
<tbody>
<tr><td>Static generation</td><td>Yes</td><td>Marketing sites, blogs, docs</td></tr>
<tr><td>Server rendering</td><td>Yes</td><td>Shops, listings, content that changes often</td></tr>
<tr><td>Browser rendering only</td><td>No</td><td>Private dashboards behind a login</td></tr>
</tbody></table></div>`,
  right: ["Prices in plain HTML", `In one observed conversation, ChatGPT found Ahrefs' pricing straight away [[ahcited]].`],
  wrong: ["Prices hidden behind JavaScript", `In the same conversation, ChatGPT couldn't find the pricing of two competing tools, Profound and Peec, and blamed JavaScript [[ahcited]]. If your prices only load with JavaScript, an AI tool may answer without them.`],
  tasks: ["Run <code>curl -s -L https://example.com | grep -o -i \".\\{0,60\\}a short phrase.\\{0,60\\}\"</code> on three sites. Pick a phrase without links, bold words or apostrophes. If nothing prints, look for it in the page source before you decide that it is missing, because a block page prints nothing either.", "Turn off JavaScript in Chrome DevTools (Command Menu, \"Disable JavaScript\") and reload those sites.", "Find one local business site that fails. Write the finding in two sentences the owner would understand."],
  save: "Your two-sentence finding, and the proof.",
  quiz: [
    ["What does Google index for a JavaScript page?", ["The rendered HTML", "Only the raw HTML", "A screenshot", "The JavaScript source"], "Google renders, then indexes the result."],
    ["Why serve content in the raw HTML if Google can render?", ["Other bots may not run JavaScript, and it is faster", "Google lowers the rank of any page that uses JavaScript", "Structured data is ignored unless the page has no scripts", "Browsers will soon stop running scripts on public pages"], "You are covering the engines that can't or don't render."],
    ["What is a soft 404?", ["A missing page that returns status 200", "A slow page that times out for Googlebot", "A deleted page that returns status 410", "A page with low traffic"], "The page says \"not found\" but the server says everything is fine."],
    ["Which setup is worst for a public pricing page?", ["Browser rendering only", "Static pages built in advance", "Server rendering with hydration", "Plain HTML without any scripts"], "The raw HTML would contain no prices."]
  ],
  read: ["gjs", "ahcited"] },

{ id: "d11", week: 2, title: "Speed, mobile and page experience", covers: "Core Web Vitals; mobile optimization; HTTPS; page experience",
  goal: "Read a PageSpeed report and pick the one fix that matters most.",
  body: `
<h2>Three numbers</h2>
{{cwv}}
<ul>
<li><b>LCP</b> (Largest Contentful Paint): how long until the main content shows. Good is 2.5 seconds or less.</li>
<li><b>INP</b> (Interaction to Next Paint): how fast the page reacts to a tap. Good is 200 milliseconds or less.</li>
<li><b>CLS</b> (Cumulative Layout Shift): how much things jump around. Good is 0.1 or less [[vitals]].</li>
</ul>
<h2>How much does speed help ranking?</h2>
<p>Google says its core ranking systems look to reward good page experience, but there is no single signal, and great scores don't guarantee good rankings [[gpagex]]. Treat speed as a way to keep visitors and sales. Any ranking gain is a bonus.</p>
<h2>Field data beats lab data</h2>
<p>PageSpeed Insights shows two things. The top part is <b>field data</b> from actual Chrome users over 28 days. The bottom part is a <b>lab test</b> from one simulated load. Small sites often have no field data. In that case say "lab test only" in your report.</p>
<h2>Usual causes, usual fixes</h2>
<ul>
<li><b>Slow LCP:</b> a heavy hero image. Compress it, set its size, and don't lazy-load it.</li>
<li><b>Slow INP:</b> too much JavaScript. Break up long tasks and remove unused chat and tracking scripts.</li>
<li><b>High CLS:</b> images and ads without reserved space. Set width and height.</li>
</ul>
<h2>Mobile and HTTPS</h2>
<p>Google uses the mobile version of your site for indexing. The mobile page must hold the same content as the desktop one [[gmobile]]. HTTPS is expected, and browsers warn visitors without it.</p>`,
  right: ["Vodafone ran a proper test", `Vodafone split traffic between two versions that looked and worked the same, where one had better performance. The faster version had a 31% better LCP and 8% more sales [[vodafone]]. redBus improved INP and reported about 7% more sales [[redbus]].`],
  wrong: ["Chasing a score of 100", `Spending three weeks to go from 92 to 100 while the pages don't answer buyers' questions. The threshold is "good", and beyond it other work pays better.`],
  tasks: ["Run PageSpeed Insights on your home page, on mobile. Record LCP, CLS and whether field data exists.", "Run it on one slow local business site. Name the largest element and the most likely fix.", "Open your site on your phone and try to buy with one thumb. Note anything awkward."],
  save: "Both sets of numbers, and the one fix you would do first on each.",
  quiz: [
    ["Which set shows all three as good?", ["LCP 2.3 s, INP 180 ms, CLS 0.05", "LCP 3.0 s, INP 180 ms, CLS 0.05", "LCP 2.3 s, INP 350 ms, CLS 0.05", "LCP 2.3 s, INP 180 ms, CLS 0.3"], "The limits are 2.5 seconds, 200 milliseconds and 0.1."],
    ["PageSpeed shows no field data. What should your report say?", ["Lab test only, because there isn't enough visitor data", "The site passed, because no problems were recorded by visitors", "The site failed, because Google couldn't measure it", "The tool is broken, so leave speed out of the report"], "Be clear about what was measured."],
    ["Why is Vodafone's result stronger evidence than most speed claims?", ["It was an A/B test", "Vodafone is large", "Google hosted the page", "It is recent"], "Two versions ran at the same time, so other causes were controlled."],
    ["The mobile page hides half of the desktop content. What is the danger?", ["Google may index only what is on mobile", "Google may show the page to desktop users only", "Google may index only what is on desktop", "Google may index both versions as separate pages"], "Google indexes the mobile version."]
  ],
  read: ["vitals", "vodafone", "psi", "gcwv"] },

{ id: "d12", week: 2, title: "On-page: titles, headings, images", covers: "On-page optimization; title links; snippets; featured snippets; images and video",
  goal: "Rewrite a page's title, description and opening so that the right person clicks.",
  body: `
<h2>The parts of a page that search uses</h2>
{{anatomy}}
<h2>Title</h2>
<p>The title is usually the first thing a person or a machine reads. Google wants it descriptive and concise, unique to each page, and not stuffed with keywords [[gtitle]]. It can rewrite titles it finds unhelpful.</p>
<p>It also matters for ChatGPT. Search results reach it as a title, a short snippet and an address, and cited pages tend to have titles closer in meaning to the question [[ahcited]].</p>
<p>A simple pattern: <b>what it is, who it is for, the deciding detail.</b> For example, "SEO audit for dental clinics: US$120, delivered in 5 days".</p>
<h2>Description</h2>
<p>The meta description isn't a ranking tool. Google may use it as the snippet when it describes the page better than the text does [[gsnip]]. Write it as a two-line advert that tells the truth.</p>
<h2>Headings and opening</h2>
<ul>
<li>One main heading that agrees with the title.</li>
<li>Subheadings that read like a table of contents.</li>
<li>An opening that tells readers they are in the right place and gives the short answer.</li>
</ul>
<h2>Images and video</h2>
<ul>
<li>Use descriptive file names and alt text [[gimg]]. Alt text describes the picture for someone who can't see it.</li>
<li>For video to appear in Google, the page it sits on must be indexed and performing in Search [[gvid]].</li>
</ul>
<h2>Featured snippets</h2>
<p>You can't mark a page as a featured snippet. Google picks them [[gfeat]]. A clear question heading with a direct answer below it makes the job easier.</p>`,
  right: ["Specific title", `<p><b>Before:</b> "Home | BrightSmile"</p><p><b>After:</b> "Dentist in Leeds, open Saturdays | BrightSmile"</p><p>The second one states the service, the place and a reason to choose it. </p>`],
  wrong: ["Stuffed title", `Made-up example: "Dentist Leeds, Best Dentist, Cheap Dentist, Dental Clinic, Teeth". Google names keyword stuffing in titles as something to avoid because it looks spammy to people and to Google [[gtitle]].`],
  tasks: ["Rewrite the title and description of every page on your site. Publish them if you are happy.", "Rewrite three titles from local business sites.", "Search for your page. Compare the title Google shows with your old one. A new title can take days or weeks to appear, so look again on day 21."],
  save: "Before and after for each title.",
  quiz: [
    ["What is the main value of a meta description?", ["It can earn the click", "It raises rankings directly", "It feeds AI training", "It sets the canonical"], "It may be shown as the snippet."],
    ["Which title is best for a page about audit prices?", ["SEO audit cost: what US$100 to US$2,000 buys you", "SEO audit, cheap SEO audit, SEO audit price, best SEO audit", "Welcome to our website, the home of quality digital services", "Pricing"], "It says what the page answers and gives a reason to click."],
    ["Can you add a tag that turns your page into a featured snippet?", ["No, Google chooses", "Yes, with schema", "Yes, in robots.txt", "Yes, in Search Console"], "You can only opt out, not in."],
    ["What does good alt text do?", ["Describes the image for someone who can't see it", "Repeats the page's main keyword so that Google notices it", "Lists every colour and object that appears in it", "Names the photographer and the date it was taken"], "It serves accessibility first, and it helps image search understand the picture."]
  ],
  read: ["gtitle", "gsnip", "gimg"] },

{ id: "d13", week: 2, title: "Structured data and entities", covers: "Structured data; entity SEO; entity consistency",
  goal: "Add valid Organization markup, and explain what it does and doesn't do.",
  body: `
<h2>Entities: things, not words</h2>
<p>Search engines store facts about things: people, businesses, places and products. Each thing is an <b>entity</b>. "Apple" the company and "apple" the fruit are two different entities.</p>
{{entity}}
<p>You help engines get your entity right by saying the same thing everywhere: the same name, address, description and links on your site, your Google Business Profile, LinkedIn and directories.</p>
<h2>Structured data</h2>
<p>Structured data is a block of code, usually JSON-LD, that states facts in a format machines read easily. It can make a page eligible for special results, such as review stars or product details [[gsd]]. Eligible doesn't mean guaranteed.</p>
<pre><code>&lt;script type="application/ld+json"&gt;
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Example Studio",
  "url": "https://example.com/",
  "logo": "https://example.com/logo.png",
  "sameAs": ["https://www.linkedin.com/company/example"]
}
&lt;/script&gt;</code></pre>
<p>Paste the whole block into the page's HTML, including the script tags. Without them, visitors see the code and Google can't read it.</p>
<h2>Rules</h2>
<ul>
<li>Mark up only what visitors can see on the page [[gsdpol]].</li>
<li>Never invent reviews or ratings.</li>
<li>Use the types in Google's gallery [[gsdgal]]. Other types are allowed, but Google shows nothing special for them.</li>
</ul>
<h2>What it doesn't do</h2>
<p>Google says no special schema is needed for its AI features [[gaiguide]]. In a matched test, adding schema produced no short-term rise in AI citations [[ahschema]]. Microsoft does recommend schema for its AI answers [[bingguide]]. So use it for eligibility and clarity, and don't sell it as an AI trick.</p>
<p>FAQ rich results stopped appearing in Google on 7 May 2026 [[gupdates]]. Many blogs still recommend FAQ schema for them. That is a quick test of whether an adviser is up to date.</p>`,
  right: ["Rakuten marked up its recipes", `Rakuten had used recipe structured data since 2012, and worked with Google in 2017 to improve it. Google's case study reports 2.7 times more traffic from search and sessions 1.5 times longer [[rakuten]]. It is an old case, published in 2018, and recipes have their own special result, so don't expect that from a service page.`],
  wrong: ["Five stars that nobody gave", `Adding <code>AggregateRating</code> with 4.9 stars when the page shows no reviews breaks Google's rules that markup must match visible content [[gsdpol]]. It can cost that page its rich results.`],
  tasks: ["Write Organization markup for your business and put it on the home page.", "Test it with the Rich Results Test and fix every error.", "Search your business name. List every place where the name, description or link differs."],
  save: "Your JSON-LD, the test result, and the list of mismatches.",
  quiz: [
    ["What does valid structured data give you?", ["Eligibility for some special results", "A higher ranking for the marked-up page", "A guaranteed rich result within days", "A place in ChatGPT's list of sources"], "Google decides whether to show it."],
    ["An adviser recommends FAQ schema to win FAQ rich results in Google. What do you know?", ["Google stopped showing them in May 2026", "They only appear when a page has ten questions or more", "They only appear on phones, so check there first", "Google now charges sites a fee to show them"], "The advice is out of date."],
    ["Which markup breaks the rules?", ["Ratings that don't appear on the page", "A product price that is also shown on the page", "An Organization logo that is also in the header", "A sameAs link to a LinkedIn page that the footer also links to"], "Markup must match visible content."],
    ["What is an entity?", ["A specific thing that a search engine knows facts about", "A keyword that has high volume and low competition", "A page that has valid structured data on it", "A link from a site that Google already trusts"], "The same word can refer to several entities."]
  ],
  read: ["gsd", "gorg", "rrt"] },

{ id: "d14", week: 2, review: true, title: "Review 2: a full technical audit", covers: "Site crawlers and audits; review of days 8 to 13",
  goal: "Produce a technical audit that a small business owner could act on tomorrow.",
  body: `
<h2>Work from the most serious problem down</h2>
{{triage}}
<p>Fix in this order, because each level depends on the one above it. A slow page that is indexed can still earn money. A fast page that is blocked earns nothing.</p>
<h2>Report format</h2>
<ol>
<li><b>Bottom line</b> in two sentences.</li>
<li><b>Top three fixes</b>, each with the problem, the proof, the fix and who should do it.</li>
<li><b>Everything else</b> in a table.</li>
<li><b>What I couldn't check</b>, and why.</li>
</ol>
<p>The last part builds trust.</p>
<h2>Tools give leads, not proof</h2>
<p>If a tool says "no sitemap found", open the address yourself. Tools fail on subfolders, bot protection and slow servers. An empty result can mean the check didn't run.</p>`,
  right: ["An audit that found the few things that mattered", `After a redesign, a consumer goods company lost 26% of its traffic. Seer's audit found 163,198 addresses without a proper redirect, about 90,000 missing pages and mismatched canonical tags. Seer reports that organic traffic later rose 126% [[seermig]]. The agency published this about its own work and doesn't name the client, so treat the result as a claim. Copy the method, which was counting each problem and fixing the costly ones first.`],
  wrong: ["The 90-page tool export", `Sending an automated PDF with 412 "errors", most of them trivial. The owner can't tell what matters, so nothing gets fixed and you look like every other seller.`],
  tasks: ["Audit one site in full: your own, or a local business you know. Use the free version of Screaming Frog, PageSpeed Insights, the Rich Results Test, Search Console if you have access, and your own eyes.", "Write the report in the four-part format, on one or two pages.", "Read it aloud as if you were the owner. Cut every word they wouldn't understand.", "Turn it into a one-page offer: what is included, the price, the delivery time and what you don't promise. Show it to one business owner and ask what is unclear.", "Without notes, write the main point of two lessons from week 1. Then check them."],
  save: "The bottom line and the top three fixes from your report.",
  quiz: [
    ["Which problem do you fix first?", ["A noindex tag on the main service page", "An LCP of 2.9 seconds on the main service page", "A missing alt text on the home page", "A meta description that is too long"], "A page that can't be listed can't earn anything."],
    ["A tool reports \"0 pages with canonical tags\". What do you do next?", ["Check a page's source by hand", "Report it to the client as critical", "Run a second tool and average them", "Leave it out, because tools are often wrong"], "Confirm negatives yourself before they go into a report."],
    ["Why include \"what I couldn't check\"?", ["It is honest and stops the client assuming everything passed", "Google requires it before it will act on a report", "It makes the report look longer and worth its price", "It protects you from having to give any refunds later"], "Silence looks like a pass."],
    ["Which finding is written best for an owner?", ["Customers on phones wait 6 seconds before they see your menu. Compressing one photo should fix most of it.", "Mobile LCP is 6.0 s in a throttled lab run. Reduce the resource load delay and use a modern image format.", "Your website performs poorly on phones, and it is important to improve it soon so that you stay competitive.", "We found 14 render-blocking resources and a low score, which your developer must resolve straight away."], "It states the effect, the cause and the fix in plain words."]
  ],
  read: ["gstart", "gthird", "ahbasics"] }
];
