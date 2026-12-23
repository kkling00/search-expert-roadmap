import type { Lesson } from "./types.ts";

export const week4: Lesson[] = [
{ id: "d22", week: 4, title: "ChatGPT in depth", covers: "ChatGPT Search; AI crawlers; getting found and getting cited",
  goal: "Explain the two gates a page passes before ChatGPT cites it, and check both for any site.",
  body: `
<h2>Two gates</h2>
{{gates}}
<h2>Gate 1: getting found</h2>
<ul>
<li>ChatGPT searches only for some questions. In free, logged-out use, 14.4% of responses contained searches it had written itself [[ahfanout]].</li>
<li>OpenAI says it sometimes works with other search providers, and that it rewrites a request into more targeted queries [[oaisearch]].</li>
<li>It also has its own index. Ahrefs says OpenAI confirmed this in October 2026 [[ahcited]]. On free accounts, most found pages come from that index, according to research by Resoneo. In a sample of paid accounts in thinking mode, about 75% of results were scraped from Google [[resoneo]].</li>
</ul>
<p>So you need both: OAI-SearchBot must be able to reach you, and ranking in Google still helps.</p>
<h2>Gate 2: getting cited</h2>
<p>The model sees a title, a short snippet and an address before it decides what to open. Resoneo found stored snippets of about 200 characters, usually from the start of the page, with the H1 included for 83.6% of the pages that had one [[resoneo]]. So keep banners, breadcrumbs and long image descriptions from crowding the top of your page code.</p>
<p>Then it needs an answer. Cited pages were more than twice as likely to hold a clear one [[ahcited]].</p>
<h2>Check whether you are in the index</h2>
<p>In a private window, logged out, ask ChatGPT:</p>
<pre><code>Search the web for: "Your exact page title" site:yoursite.com
List the results with their URLs. Don't open any page.</code></pre>
<p>If your page appears, it is probably in the index. Run it twice, because each run can search differently. This is a useful hint, not proof [[ahcited]].</p>
<h2>Business Hub and ads</h2>
<p>Since November 2026 eligible businesses can claim a profile in ChatGPT. It is in beta. They can correct their details and see mentions and website clicks. Online service businesses outside the US were added on 19 November [[oaibiz]]. Check that a client is eligible before you promise it. OpenAI also sells ads, and says they are kept separate from answers [[oaiads]]. Paying doesn't buy a citation.</p>`,
  right: ["Being the official source", `The word "official" appeared in 13.1% of ChatGPT's English searches in September 2026, and "price" in 8.9%. About three quarters of its most common single-site searches went to a brand's own website [[ahfanout]]. A clear pricing page is a direct answer to how it searches.`],
  wrong: ["\"ChatGPT just uses Bing\"", `This was a common claim, and many agencies still repeat it. OpenAI's help page mentions several providers [[oaisearch]], and there is now evidence of its own index and of Google scraping [[peec]] [[resoneo]]. Say "it uses its own index and other providers, and the mix changes".`],
  tasks: ["Run the index check for three of your pages.", "Read about claiming a business in ChatGPT. Decide whether your business should do it. Creating the account and proving identity are steps only you can do.", "Ask ChatGPT five questions about your business by name. Mark each answer right, wrong or missing.", "Check six more sites for your day 15 study. It takes about 15 minutes."],
  save: "Index check results, and any wrong facts about your business.",
  quiz: [
    ["What are the two gates?", ["Getting found, then getting cited", "Training, then ranking", "Crawling, then paying", "Indexing, then sharing"], "A page must be retrieved before it can be chosen."],
    ["Which statement about ChatGPT's sources is safest?", ["It uses its own index and other providers, and the mix changes", "It only uses Bing", "It only uses Google", "It never searches the web"], "The evidence points to a changing mix."],
    ["What should sit near the top of the page code?", ["The heading and the substance of the page", "A cookie banner", "A long breadcrumb trail", "Alt text of a decorative image"], "Stored snippets are short and usually start at the top."],
    ["A client wants to buy ChatGPT ads to be cited more. What do you tell them?", ["Ads are separate from answers, by OpenAI's account", "It works after US$1,000", "Citations are sold per click", "Ads replace OAI-SearchBot"], "They can buy ads for reach, but not a citation."]
  ],
  read: ["ahcited", "resoneo", "oaibiz"] },

{ id: "d23", week: 4, title: "Google AI, Bing, Perplexity and Claude", covers: "AI Overviews; AI Mode; Copilot; Perplexity; Claude; Gemini",
  goal: "Say what is known, and what isn't, about how each engine picks sources.",
  body: `
<h2>One table to keep</h2>
<div class="scroll"><table>
<thead><tr><th>Engine</th><th>What we know</th><th>Your first check</th></tr></thead>
<tbody>
<tr><td>Google AI Overviews and AI Mode</td><td>Run on core Search ranking, use query fan-out, need an indexed page that can show a snippet, on a site that hasn't opted out in Search Console [[gaiguide]]</td><td>Search Console: indexing, and the Generative AI report</td></tr>
<tr><td>Gemini app</td><td>Separate from Search. Google-Extended controls grounding there [[gcontrols]]</td><td>Is Google-Extended allowed?</td></tr>
<tr><td>Bing and Copilot</td><td>Bing Webmaster Tools reports citations, cited pages and a sample of grounding queries [[bingai]]. Since June 2026 it also previews your share of citations for a query [[bingshare]]</td><td>Verify the site in Bing Webmaster Tools. It is free.</td></tr>
<tr><td>Perplexity</td><td>PerplexityBot builds its search results and isn't used for training [[pplxbots]]. How it ranks isn't published.</td><td>Is PerplexityBot allowed?</td></tr>
<tr><td>Claude</td><td>Claude-SearchBot and Claude-User affect visibility [[antbots]]. How it ranks isn't published.</td><td>Are both allowed?</td></tr>
</tbody></table></div>
<h2>AI Overviews against AI Mode</h2>
<ul>
<li><b>AI Overviews</b> sit at the top of a normal results page.</li>
<li><b>AI Mode</b> is a full conversation. Google is joining the two, so that a follow-up question moves the user from an Overview into AI Mode [[io26]].</li>
</ul>
<h2>Does ranking in the top 10 still matter?</h2>
<p>Yes, but it isn't the whole story. Ahrefs found that 37.9% of pages cited in AI Overviews also ranked in the top 10 for the same query, down from about 76% in July 2025 [[ahtop10]]. About 31% ranked between 11 and 100, and 31% were outside the top 100. Ahrefs thinks fan-out searches explain much of this, but hasn't proved it. You may rank for one of those smaller searches without ranking for the main one.</p>
{{overlap}}
<h2>Bing is worth ten minutes</h2>
<p>Bing's report shows a sample of the phrases its AI used to find your pages. Google's AI report shows clicks and impressions [[gaiperf]], and its Insights report groups the searches where your site appeared in AI answers [[gaiguide]]. For a small site, Bing's view is a free look at how machines phrase things.</p>`,
  right: ["Different checks for different engines", `"You are indexed in Google and eligible for AI Mode. PerplexityBot is blocked by your firewall. Claude-SearchBot is allowed." That is three facts, each checked, each with its own fix.`],
  wrong: ["Assuming one engine speaks for all", `In July 2024 Reddit changed its robots.txt and Bing stopped crawling it, which Microsoft confirmed. Google, which had signed a data deal with Reddit, still showed its results. Reddit said the block and the deal were unrelated [[redditbing]]. Someone who checked only Google would have missed that Reddit was fading from other engines. Check each engine on its own.`],
  tasks: ["Verify a site in Bing Webmaster Tools and open AI Performance. A new site may show no data.", "Ask the same buying question in Google AI Mode, Copilot, Perplexity and Claude. Make a table of brands named and sites cited.", "Mark which cited sites appear in more than one engine. Those are your outreach targets.", "Check six more sites for your day 15 study. It takes about 15 minutes."],
  save: "Your comparison table and the shared sources.",
  quiz: [
    ["Which free tool shows sample phrases that an AI used to find your pages?", ["Bing Webmaster Tools", "Google Trends", "PageSpeed Insights", "Rich Results Test"], "It calls them grounding queries."],
    ["What share of AI Overview citations also ranked in the top 10 in Ahrefs' newer data?", ["About 38%", "About 76%", "About 99%", "About 5%"], "It was about 76% in July 2025."],
    ["How does Perplexity rank sources?", ["It isn't published", "By domain rating", "By llms.txt", "By ad spend"], "Say so honestly when a client asks."],
    ["Google-Extended is disallowed. What is affected?", ["Grounding in the Gemini app, and training", "AI Overviews", "Normal Search ranking", "Google Maps"], "Search features have their own control."]
  ],
  read: ["bingai", "ahtop10", "pplxbots", "bingwm"] },

{ id: "d24", week: 4, title: "Local and international search", covers: "Local search; personalization and localization; hreflang",
  goal: "Improve a local business listing, and decide correctly between one language site and several.",
  body: `
<h2>Local ranking has three published factors</h2>
{{local}}
<ul>
<li><b>Relevance:</b> does the profile match the search? Fill in every field and choose the most specific main category.</li>
<li><b>Distance:</b> how far away is the searcher? You can't change this one.</li>
<li><b>Prominence:</b> how well known is the business? Google says more reviews and positive ratings can help [[glocal]].</li>
</ul>
<p>Whitespark surveyed 47 local specialists for 2026. They rated reviews and behaviour, such as people visiting the shop and looking through its photos, as growing in importance [[whitespark]]. That is expert opinion, not Google data.</p>
<h2>A short local routine</h2>
<ol>
<li>Claim the Google Business Profile. Use the name that is on the shop sign, with no added keywords [[ggbp]].</li>
<li>Add hours, services, prices and new photos.</li>
<li>Ask every customer for a review and reply to all of them, with no rewards [[greview]].</li>
<li>Build one useful page for each location, with local details.</li>
<li>Keep the name, address and phone number the same everywhere.</li>
</ol>
<h2>International</h2>
<p>If you have versions for different languages or regions, use <code>hreflang</code> to tell Google which is which [[gintl]]. The rules that people break most often:</p>
<ul>
<li>Every version must list all the others, and itself.</li>
<li>Use language codes with an optional region, such as <code>en-MY</code> or <code>ms</code>.</li>
<li>Have the translation checked by a fluent speaker.</li>
</ul>
<p>Don't make copies for each country if nothing differs. One English site can serve Ireland and the US. Add a separate page when prices, laws or examples differ.</p>`,
  right: ["The complete profile", `A clinic lists its exact category, Saturday hours, prices from £40, 25 photos from this year, and replies to every review by name. Each field answers something that a person, or an AI answer, might ask.`],
  wrong: ["Keywords in the business name", `Renaming a profile "Smile Dental, Best Cheap Dentist Leeds Braces Implant" breaks Google's guidelines for business names [[ggbp]] and can lead to suspension.`],
  tasks: ["Pick a local business. Score its profile: category, hours, services, photos, reviews, replies, website.", "Search its main service from your phone. Note who appears in the map results, and what they do better.", "Decide whether your site needs pages in a second language. Write down the evidence for and against.", "Check six more sites for your day 15 study. It takes about 15 minutes."],
  save: "The profile score, three improvements, and your second-language decision.",
  quiz: [
    ["Which local factor can't you improve with work?", ["Distance", "Relevance", "Prominence", "Review replies"], "The searcher's position is out of your hands."],
    ["What does hreflang do?", ["Tells Google which language or region version to show", "Translates your page", "Raises rankings abroad", "Blocks foreign visitors"], "It is a pointer between versions."],
    ["A client wants to give a free coffee for each review. What do you say?", ["Google forbids rewards for reviews", "It is fine if they are honest", "It is fine under US$5", "Only negative ones are banned"], "Ask everyone and offer nothing in return."],
    ["Where do the Whitespark factors come from?", ["A survey of local search experts", "Google's internal data", "A randomized test", "Court records"], "It is useful opinion, and should be labelled that way."]
  ],
  read: ["glocal", "gintl", "whitespark"] },

{ id: "d25", week: 4, title: "Shops and AI agents", covers: "Ecommerce SEO; agentic commerce; UCP; ACP; WebMCP; agent-friendly sites",
  goal: "Test whether an AI agent could complete the main task on a website.",
  body: `
<h2>A new kind of visitor</h2>
<p>An AI agent acts for a person. It compares, fills in forms and sometimes buys. Google's web team says agents read a site in three ways [[agentux]].</p>
{{agents}}
<p>Good news for you: what helps agents is mostly good, accessible frontend work.</p>
<ul>
<li>Use proper <code>&lt;button&gt;</code> and <code>&lt;a&gt;</code> elements, not clickable divs.</li>
<li>Connect each <code>&lt;label&gt;</code> to its field.</li>
<li>Keep the layout stable, and don't cover controls with invisible layers.</li>
</ul>
<h2>The new standards</h2>
<div class="scroll"><table>
<thead><tr><th>Name</th><th>What it does</th><th>Status in December 2026</th></tr></thead>
<tbody>
<tr><td>UCP</td><td>Lets people buy inside AI Mode and Gemini. The shop remains the seller [[ucp]].</td><td>Waitlist</td></tr>
<tr><td>ACP</td><td>Open standard from OpenAI and Stripe for agent checkout [[acp]]</td><td>Published. OpenAI put its own Instant Checkout on the back burner in March and lets shops use their own checkout [[techcrunch]].</td></tr>
<tr><td>WebMCP</td><td>Lets a site offer named actions that a browser agent can call [[webmcp]]</td><td>Proposed standard, in a Chrome origin trial</td></tr>
</tbody></table></div>
<p>Know these names. Don't sell them to a small client yet, unless they run a shop with clean product data.</p>
<h2>Shop basics that still decide sales</h2>
<ul>
<li>Accurate product feeds: price, stock, variants and shipping.</li>
<li>One indexable page for each product, with Product markup that matches it.</li>
<li>Your own description and photos, not the maker's text used by 200 other shops.</li>
<li>Category pages that help people choose.</li>
</ul>`,
  right: ["A form any visitor can finish", `A booking form with three labelled fields, a proper button and a clear confirmation works for a person in a hurry, a screen reader and an agent. It is one piece of work with three benefits.`],
  wrong: ["Betting on one checkout", `OpenAI launched Instant Checkout in September 2025. By March 2026 it said the first version lacked the flexibility it wanted, and moved its focus to product discovery [[techcrunch]]. It said shops could still offer checkout through apps inside ChatGPT. Wait for proof before you invest in a new channel.`],
  tasks: ["Tab through a local shop's site using only the keyboard. Note where you get stuck. An agent often gets stuck there too.", "Open the Accessibility panel in Chrome DevTools on its main button. Check that it has a name and a role.", "Try to get an AI assistant with browsing to find the price and stock of one product on that site.", "Check six more sites for your day 15 study. It takes about 15 minutes."],
  save: "Where you got stuck, and how you would fix it.",
  quiz: [
    ["Which are the three ways agents read a site?", ["Screenshots, HTML and the accessibility tree", "Sitemaps, feeds and ads", "Cookies, logs and forms", "Titles, links and schema"], "That is how Google's web team describes it."],
    ["Which change helps agents and disabled users alike?", ["Using a real button element with a clear name", "Adding llms.txt", "Hiding prices until login", "Adding hover-only menus"], "Both depend on correct semantics."],
    ["What is WebMCP's status?", ["A proposed standard in an origin trial", "Required by Google", "Abandoned", "A paid plugin"], "It is worth watching, not worth selling yet."],
    ["What lesson does Instant Checkout teach?", ["New AI channels can change direction within months", "AI shopping will never work", "Feeds don't matter", "Always build first"], "Keep your data clean and your bets small."]
  ],
  read: ["agentux", "ucp", "webmcp", "gecom"] },

{ id: "d26", week: 4, title: "YouTube, app stores and Amazon", covers: "YouTube SEO; Reddit and TikTok search; app store optimization; Amazon SEO",
  goal: "Apply one model to any search box: match, appeal, satisfaction.",
  body: `
<h2>Every search box asks the same three questions</h2>
{{threeq}}
<div class="scroll"><table>
<thead><tr><th>Place</th><th>Match</th><th>Appeal and satisfaction</th></tr></thead>
<tbody>
<tr><td>YouTube</td><td>Title, tags, description and the video's content</td><td>Engagement such as watch time for that query, quality, and personal history [[yt]]</td></tr>
<tr><td>Apple App Store</td><td>Title, subtitle, keywords and main category. The keyword field holds 100 characters.</td><td>Downloads, ratings and reviews [[apple]]</td></tr>
<tr><td>Google Play</td><td>Title and descriptions. There is no hidden keyword field, so your wording matters.</td><td>A clear store listing, plus app quality and reviews [[play]]</td></tr>
<tr><td>Amazon</td><td>Product title, description, bullet points and hidden search terms</td><td>Photos, price, reviews and delivery speed [[amazon]]</td></tr>
</tbody></table></div>
<h2>YouTube also feeds AI answers</h2>
<p>Among pages cited in AI Overviews that ranked outside the top 100, 18.2% were YouTube links [[ahtop10]]. Brand mentions on YouTube also correlated with AI visibility, at 0.64 [[ahmention]]. For a small company, one clear screen recording that answers a buyer question is a cheap experiment.</p>
<h2>TikTok and Reddit</h2>
<p>People search in both. TikTok's help page on search couldn't be opened when this course was checked, so treat every list of TikTok ranking factors as something to test. Say the topic in the first seconds, put the phrase on screen and in the caption, and check what appears for your own query. On Reddit, read each community's rules first. Many limit or ban promotion.</p>
<h2>Which one should you learn deeply?</h2>
<p>If you sell services to businesses, YouTube is usually the only one here that fits your buyers. Learn the others well enough to answer a question, then stop.</p>`,
  right: ["A title that states the result", `"I audited a dental website in 10 minutes. Here are the 5 problems." The viewer knows the topic, the length and the payoff. The video then has to deliver, because watch time is part of the measure.`],
  wrong: ["Copying keywords between stores", `Using rivals' app names in Apple's keyword field is on Apple's list of things not to do, and improper keywords are a common reason for rejection [[apple]].`],
  tasks: ["Search one of your buyers' questions on YouTube. Note the title, length and age of the top five.", "Write three titles and the first 15 seconds of a script for your own video on it.", "Choose one app or Amazon product. Judge its listing with the three questions.", "Check six more sites for your day 15 study. It takes about 15 minutes."],
  save: "Your best title and opening. Say whether you will record it.",
  quiz: [
    ["Which signal does YouTube name for search?", ["Watch time for that query", "Number of links to your site", "Video file size", "Channel age"], "Engagement for the query is one of the signals it describes."],
    ["How long is Apple's keyword field?", ["100 characters", "30 characters", "500 characters", "Unlimited"], "Separate terms with commas and don't repeat words from the title."],
    ["What applies to every search box?", ["Match the query, win the click, satisfy the person", "Backlinks decide everything", "Longer descriptions win", "Schema is required"], "The signals differ, but the three questions stay the same."],
    ["How should you speak about TikTok ranking factors?", ["As something to test, because official documentation is thin", "As proven facts", "As the same as Google's", "As irrelevant to everyone"], "Label it as a hypothesis."]
  ],
  read: ["yt", "apple", "amazon"] },

{ id: "d27", week: 4, title: "Measuring what matters", covers: "Search Console; visibility metrics; rank tracking; traffic analysis; zero-click attribution; AI visibility measurement",
  goal: "Build a one-page monthly report that tells an owner whether the work is paying off.",
  body: `
<h2>Measure in layers</h2>
{{funnel}}
<p>Work from the bottom up. If enquiries rise while clicks fall, the work is going well. If clicks rise while enquiries stay flat, it isn't.</p>
<h2>Where each number comes from</h2>
<div class="scroll"><table>
<thead><tr><th>Question</th><th>Source</th><th>Limit</th></tr></thead>
<tbody>
<tr><td>Are we shown and clicked in Google?</td><td>Search Console Performance report</td><td>Position is an average</td></tr>
<tr><td>Are we shown in Google's AI answers?</td><td>Generative AI performance report, with clicks and impressions [[gaiperf]]</td><td>Leaves out the Gemini app</td></tr>
<tr><td>Who came from ChatGPT and others?</td><td>Google Analytics, AI Assistant channel [[gachan]]</td><td>Only when a referrer is passed on. Leaves out AI Overviews and AI Mode.</td></tr>
<tr><td>Are we named in AI answers?</td><td>Your own prompt set, repeated</td><td>A sample, not a ranking</td></tr>
<tr><td>Did it bring business?</td><td>Enquiries and sales, plus "How did you hear about us?"</td><td>People forget</td></tr>
</tbody></table></div>
<h2>AI answers have no fixed ranking</h2>
<p>SparkToro had 600 volunteers run 12 prompts almost 3,000 times. The chance of getting the same brand list twice was under 1 in 100 [[spark]]. So "we rank number 2 in ChatGPT" means very little. "We were named in 14 of 40 answers, up from 5 of 40" means something.</p>
{{stability}}
<h2>A fair way to measure it</h2>
<ol>
<li>Fix a set of 20 prompts and don't change it.</li>
<li>Run each prompt several times, on several days, in each engine.</li>
<li>Count how often you are <b>named</b> and how often you are <b>cited</b>. They are different things.</li>
<li>Record the date, engine, country and account type.</li>
<li>Compare months, not days.</li>
</ol>
<p>Brand mentions hold steadier than citations, so Ahrefs suggests them as the better goal [[ahstable]].</p>`,
  right: ["Reporting with uncertainty", `"In December we were named in 14 of 40 answers. In November it was 9 of 40. That is encouraging, but with 40 answers it could still be luck. We will know more in January."`],
  wrong: ["Traffic as the only goal", `HubSpot's story cuts both ways. A report on traffic alone would have shown a disaster, with organic visits down about 80% from their peak. Yet its marketing chief says revenue grew nearly 20% in 2025 [[hubspot]].`],
  tasks: ["Build a one-page monthly report template for a client, with no more than eight numbers.", "Fill it in with your own baseline from day 7.", "Add one sentence to each number that says what you would do if it fell.", "Check six more sites for your day 15 study. It takes about 15 minutes.", "Start tomorrow's check early: ask the first ten of your 20 prompts today and save the answers."],
  save: "The eight numbers you chose, and why.",
  quiz: [
    ["Which sentence is honest?", ["We were named in 14 of 40 answers this month", "We rank second in ChatGPT", "We own AI search", "Our AI score is 87"], "It states the sample and can be checked."],
    ["Where do AI Overview clicks appear?", ["Search Console's Generative AI performance report", "The AI Assistant channel in Google Analytics", "Nowhere", "PageSpeed Insights"], "Google Analytics keeps them out of the AI Assistant channel."],
    ["Clicks fell 10% and enquiries rose 30%. What do you tell the client?", ["The work is paying off, and here is why clicks matter less", "The campaign failed", "Buy ads at once", "Hide the clicks"], "Enquiries sit closer to money."],
    ["What is the difference between a mention and a citation?", ["A mention names you, a citation links to your page", "They are the same", "A citation is paid", "A mention needs schema"], "You can have either one without the other."]
  ],
  read: ["spark", "ahstable", "gachan", "gperf"] },

{ id: "d28", week: 4, review: true, title: "Testing, and review 4", covers: "SEO and GEO testing; review of days 22 to 27",
  goal: "Run your first repeatable AI answer check, and design one fair test.",
  body: `
<h2>Two kinds of test</h2>
{{testdesign}}
<ul>
<li><b>Before and after:</b> change a page and compare. It is easy but weak, because seasons, updates and rivals change too.</li>
<li><b>Split test:</b> change half of a group of similar pages and leave the other half alone. It is much stronger, but needs many similar pages.</li>
</ul>
<p>A small site can still learn. Change one thing, write down your prediction first, keep a comparison page, and wait several weeks. Record tests that fail as well.</p>
<h2>Rules</h2>
<ul>
<li>One change at a time.</li>
<li>Decide the measure and the end date before you start.</li>
<li>Don't show Googlebot something different from what visitors see. For split-address tests, use <code>rel="canonical"</code> and temporary redirects [[gtest]].</li>
<li>One citation returning after an edit proves nothing, because citations often come back by themselves [[ahstable]].</li>
</ul>
<h2>Today's main job: the 20-question check</h2>
<p>Do one AI answer check by hand before you sell a monthly service. Finish it today, with the 20 prompts from day 5.</p>
<ol>
<li>Run all 20 in ChatGPT and in Google AI Mode, in a private window. In ChatGPT, turn on web search first and note that you did, or many answers will have no sources.</li>
<li>For each one, record which brands are named, which sites are cited, and whether you appear.</li>
<li>Time yourself. That number tells you what the service costs you to deliver.</li>
</ol>`,
  right: ["The matched schema test", `Ahrefs compared 1,885 pages that added schema with 4,000 similar pages that didn't, over the same months [[ahschema]]. The comparison group is what made the answer believable. It also published a result that many people didn't want.`],
  wrong: ["\"We changed 14 things and traffic went up\"", `Nobody can say which change helped, or whether any did. The next client gets all 14 again, at full price.`],
  tasks: ["Run the 20-question check and save every answer.", "Write down how long it took, and what you would automate.", "Design one test for your site: prediction, change, comparison, measure and end date.", "Without notes, write the main point of two lessons from weeks 1 to 3. Then check them."],
  save: "Your count (named in x of 20, for each engine), the minutes it took, and your test plan.",
  quiz: [
    ["Why is a split test stronger than before and after?", ["Outside changes hit both halves equally", "It is faster", "Google prefers it", "It needs no measuring"], "The comparison group absorbs seasons and updates."],
    ["What must you decide before a test starts?", ["The measure and the end date", "The headline of the case study", "The price increase", "The number of links"], "Otherwise you will stop when the result looks good."],
    ["You edited a page and a citation came back the next day. What does it prove?", ["Nothing on its own", "The edit worked", "ChatGPT recrawled at once", "Your schema is right"], "About three quarters of lost citations return by themselves within 20 days."],
    ["What is the business reason to time your AI check?", ["To know what the monthly service costs you to deliver", "To rank faster", "To please Google", "To shorten the report"], "Price and capacity depend on it."]
  ],
  read: ["gtest", "ahschema"] },

{ id: "d29", week: 5, title: "Where search is heading", covers: "Forecast to the end of 2027",
  goal: "Hold an opinion about the future that you can defend, and say what would change your mind.",
  body: `
<h2>Read the forecast page first</h2>
<p>Open the <a href="/forecast/">Forecast</a> page. It lists predictions to the end of 2027. Each one has a probability, the evidence on both sides, and what would prove it wrong. The probabilities are my judgement from the evidence in this course. They aren't measured.</p>
<h2>The three forces behind it</h2>
{{forces}}
<ol>
<li><b>Answers replace some clicks.</b> The strongest test so far found organic clicks down about 40% on queries with AI Overviews [[promarket]], and users were no more satisfied [[rct]].</li>
<li><b>Money follows attention.</b> Google's search revenue grew in the third quarter of 2026, while AI Mode still earned less per query than normal search [[q3call]]. Expect more ads in answers.</li>
<li><b>Rules arrive slowly.</b> A US judge dismissed publishers' cases over AI Overviews on 30 September 2026 [[techtimes]]. The UK regulator ordered Google in June to let publishers opt out and to give clear credit. It has nine months to finish, so check again in March 2027 [[cma]].</li>
</ol>
<h2>What to do whatever happens</h2>
<ul>
<li>Own something original: data, tools, experience or a point of view.</li>
<li>Be easy to verify, with clear facts on your own site and the same facts elsewhere.</li>
<li>Build direct contact with customers, such as email and repeat business.</li>
<li>Keep the technical base clean, because every engine and agent depends on it.</li>
</ul>
<h2>How to forecast well</h2>
<p>Give a date and a probability. Write what would prove you wrong. Then check back. Experts who never score their own predictions aren't forecasting. They are performing.</p>`,
  right: ["A forecast with an exit", `Duane Forrester predicts that ranked results and AI answers will both keep running through 2027, with the ranked page kept mostly out of habit and for advertisers. He also states what would prove him wrong, and discloses that he sells measurement software in this field [[sej27]].`],
  wrong: ["\"SEO is dead\"", `It has been announced for over a decade. In November 2026 organic search still sent about 32 times as many visits as AI platforms [[seranking]]. What is dying is thin, generic content written only for clicks.`],
  tasks: ["Read the forecast page. Choose the two predictions you disagree with most.", "Write three forecasts of your own. Give each a date, a probability and what would prove you wrong.", "Write one paragraph for a client: \"What should my business do about AI search in 2027?\""],
  save: "Your three forecasts. Put a reminder in your calendar to score them in June 2027.",
  quiz: [
    ["What makes a forecast useful?", ["A date, a probability and a way to be proven wrong", "Confidence", "A famous author", "A dramatic headline"], "You need to be able to score it."],
    ["What did the UK regulator require of Google in June 2026?", ["A publisher opt-out from AI features, and clear credit", "Closing AI Overviews", "Paying every publisher", "Removing ads"], "It was a binding conduct requirement."],
    ["Which asset holds up best in every scenario?", ["Original data and direct customer contact", "A large set of definition pages", "A high domain rating", "An llms.txt file"], "Engines can change, but these stay yours."],
    ["What does AI Mode earning less per query suggest?", ["Google has a reason to add more ads there", "Google will close it", "Search revenue is shrinking", "Ads are banned in it"], "Alphabet says ads there are expanding to more countries."]
  ],
  read: ["sej27", "rankability", "cma"] },

{ id: "d30", week: 5, review: true, title: "Capstone: original research and a client-ready audit", covers: "Everything",
  goal: "Show a stranger two things you made: a published study and a professional audit.",
  body: `
<h2>Part one: publish a small study</h2>
<p>Run the study you designed on day 15. Keep it small and careful. For example, check 30 to 50 websites in one trade and one place for five clear yes-or-no questions.</p>
{{study}}
<p>Don't name or shame individual businesses. Report totals.</p>
<h2>Part two: one complete audit</h2>
<p>Audit a business you have never looked at, of the kind you want as a client. Give yourself 90 minutes for access, structure, content, authority, AI answers and measurement. Use the four-part report from day 14. Then run a second crawl, list what you missed, and score the report from 0 to 2 on each of these:</p>
<ul><li>It found the right top problem.</li><li>Every finding has proof.</li><li>Each fix is specific enough to do tomorrow.</li><li>The owner would understand every word.</li><li>It says what you couldn't check.</li></ul>
<p>Eight out of ten is a pass. This becomes your sample.</p>
<h2>Part three: the exam</h2>
<p>The quiz below has 12 questions from the whole course. Questions you missed in earlier lessons are added, with a few you got right. Your first attempt is the one that counts, and 80% is a pass. Passing shows that you remember the course. The study and the audit show that you can use it.</p>
<h2>What you are now, honestly</h2>
<p>After 30 days you can audit a small site, explain what you found, and spot weak claims. You haven't yet shown that you can raise a client's traffic or sales, which takes months and paying clients. You won't be the foremost expert either, because nobody becomes that by studying. The title comes from publishing original findings, getting results for clients, and being right in public over years.</p>
{{path}}
<p>Next, find your first paying client, then run a second study.</p>`,
  right: ["Two months of watching one field", `A field in ChatGPT's data named where each result came from. Peec AI collected it from 21 May to 21 July 2026 and published the finding that ChatGPT has its own search index [[peec]]. This course cites it. The study took one clear question and patience.`],
  wrong: ["Another month of studying", `Your knowledge isn't what is stopping sales. If you finish this course and start a second one before you have spoken with ten prospects, you are hiding.`],
  tasks: ["Publish the study on your own site.", "Finish the sample audit and remove anything private.", "Take the exam.", "Write down the three studies you will do next, with months.", "Contact five people who would find the study useful. Use your normal approval steps before you send.", "Ask one person who does SEO or web work, and one business owner, to score your audit with the same five points. Compare their scores with yours.", "Put days 45, 60 and 90 in your calendar. On each one, repeat the day 7 baseline and the 20 prompts, score your day 28 test, and write down what you got wrong."],
  save: "Links to the study and the audit, and your next three studies.",
  quiz: [
    ["Which page can't appear in Google's AI answers?", ["One that isn't indexed", "One without schema", "One without llms.txt", "One with fewer than 1,000 words"], "Being indexed and eligible for a snippet is required."],
    ["Which bot must be allowed for ChatGPT search?", ["OAI-SearchBot", "GPTBot", "Google-Extended", "ClaudeBot"], "GPTBot is for training."],
    ["What did a matched test find about adding schema?", ["No short-term rise in AI citations", "Citations doubled", "Pages were removed", "It only worked on YouTube"], "It still helps eligibility for rich results."],
    ["A page is noindexed, slow and has a weak title. What do you fix first?", ["The noindex", "The speed", "The title", "All at once"], "Nothing else matters until it can be listed."],
    ["What does relative change of 38% mean when clicks were 10 per 100?", ["About 6 per 100 remain", "Clicks are now 38 per 100", "Clicks fell to zero", "About 9.6 per 100 remain"], "10 minus 38% of 10 is 6.2."],
    ["Which content is a commodity?", ["10 tips for a better website", "What we learned from checking 50 clinic sites", "Our prices and why we charge them", "A video of an audit in progress"], "Anyone, or any AI, can write it."],
    ["What is the best evidence that a change worked?", ["Similar unchanged pages didn't move, and yours did", "Traffic went up the same week", "The client is happy", "A tool score improved"], "The comparison rules out outside causes."],
    ["Which claim can you defend in a sales call?", ["This removes a blocker that keeps you out of ChatGPT search", "You will rank first in ChatGPT", "Google approves our method", "Citations are guaranteed in 30 days"], "It is specific and true, and it promises nothing you don't control."],
    ["Impressions are flat and clicks are down. What do you check first?", ["What changed on the results page", "Whether the site is indexed", "The robots.txt file", "The logo"], "You are still shown, but fewer people click."],
    ["What is query fan-out?", ["One question split into several searches", "A page shown in several countries", "A type of link spam", "A speed metric"], "Pages win by matching one of the smaller searches."],
    ["How should you report AI visibility?", ["Named in x of y answers, by engine and date", "As a rank from 1 to 10", "As one blended score", "As a screenshot of the best answer"], "It shows the sample and can be repeated."],
    ["What turns a practitioner into a recognized expert?", ["Published original findings and client results over time", "More courses", "A certificate", "A larger tool budget"], "Other people have to be able to use and check your work."]
  ],
  read: ["gthird", "qrg", "learningseo", "ahacad"] }
];
