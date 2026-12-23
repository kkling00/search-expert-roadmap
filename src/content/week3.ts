import type { Lesson } from "./types.ts";

export const week3: Lesson[] = [
{ id: "d15", week: 3, title: "Content that earns its place", covers: "E-E-A-T; information gain; primary data and visuals; AI content tools",
  goal: "Look at a draft and say what it adds that the top five results don't have.",
  body: `
<h2>Average content is easy to copy</h2>
<p>An AI can write an average article in seconds, so an average article is worth close to nothing. Google's AI guide says unique, valuable content that isn't a commodity is likely to matter most [[gaiguide]].</p>
{{infogain}}
<h2>Commodity or not?</h2>
<p>Google contrasts two titles in its guide [[gaiguide]]. One is a generic list of tips for first-time home buyers. The other tells how a couple skipped the inspection, saved money, and what they saw inside the sewer line. Only the second one needs a person who was there.</p>
<p>Things only you can add:</p>
<ul>
<li>Numbers you measured.</li>
<li>Photos and screenshots you took.</li>
<li>Prices you charge, and why.</li>
<li>Mistakes you made, and what they cost.</li>
<li>A clear opinion with reasons.</li>
</ul>
<h2>E-E-A-T</h2>
<p>It stands for experience, expertise, authoritativeness and trustworthiness. Google uses the idea to describe what its systems try to reward, and human raters use it to judge test results. Raters don't control how pages rank [[ghelpful]]. There is no E-E-A-T score to raise. You show it by naming the author, showing proof, citing sources and being easy to contact.</p>
<h2>Using AI to write</h2>
<p>Google doesn't ban AI-assisted writing. It acts against <b>scaled content abuse</b>: making many pages mainly to manipulate rankings, with little value for people, however they are made [[gspam]] [[ggenai]].</p>
<p>A safe way to work: you supply the facts, the experience and the opinion. AI helps with outline, wording and checks. You verify every claim. Then you put your name on it.</p>`,
  right: ["Publishing your own data", `Ahrefs, SparkToro and Seer are quoted in this course because they ran studies. One original dataset can earn mentions for years. A small version works too, such as "I checked 50 dental sites in Yorkshire. Here is what I found."`],
  wrong: ["The \"SEO heist\"", `In November 2023, a marketer boasted of copying a competitor's sitemap and using AI to publish about 1,800 articles. By Ahrefs' estimate, traffic passed 610,000 visits a week in early October, then fell to about 190,000 by mid-December. Google declined to comment [[heist]]. Ahrefs later put the loss down to a manual penalty [[ahlosers]].`],
  tasks: ["Take your top question from day 5. Read the top five results and list what they all say.", "Write down three things you can add that none of them has.", "Design a small study you can do with public information. Write one question, the rule that picks your sites, and five yes-or-no checks. Report totals only, and don't name businesses.", "Make a sheet with 36 sites picked by your rule, and one column for each check. Try the checks on two sites, and reword any check that is unclear."],
  save: "Your three additions and your study design. You will check six sites a day from day 22 to day 27, and publish on day 30.",
  quiz: [
    ["Which piece is hardest for a competitor or an AI to copy?", ["Results from 50 sites you checked yourself", "A long guide that covers every beginner SEO question", "A clear summary of Google's own advice on content", "A list of ten tips with good illustrations"], "It rests on work that only you did."],
    ["Does Google have an E-E-A-T score for your page?", ["No, it is a concept, not a score", "Yes, from 0 to 100, but Google hides it", "Yes, but only for health and money pages", "Yes, it is shown in Search Console"], "Raters use it to judge results, and they don't set rankings."],
    ["What makes AI-written content break Google's policy?", ["Making many low-value pages mainly to manipulate rankings", "Using AI for any sentence that appears on a public page", "Publishing AI text without a label that tells the readers", "Using a free AI tool when a paid one would write better"], "The purpose and the value matter, not the tool."],
    ["What is the best role for AI in your writing?", ["Shaping and checking facts and experience that you supply", "Inventing realistic examples where you have none of your own", "Publishing a new article every day without needing a review", "Rewriting competitors' best pages so that they look new"], "You stay responsible for what is true."]
  ],
  read: ["ghelpful", "ggenai", "heist"] },

{ id: "d16", week: 3, title: "Writing pages that answer (AEO)", covers: "Structuring for AI extraction; featured snippets; answer pages",
  goal: "Write a page where a reader, or a machine, finds the answer in ten seconds.",
  body: `
<h2>What the evidence supports</h2>
<p>Ahrefs compared pages ChatGPT cited with pages it found and skipped, across about 760 questions [[ahcited]].</p>
{{citedfactors}}
<ul>
<li><b>A clear answer:</b> 54% of cited pages contained a passage that answered the question on its own, against 22% of skipped pages.</li>
<li><b>Recent dates:</b> among pages that showed a date, 64% of cited pages were from the last 12 months, against 50%.</li>
<li><b>Answer placed first:</b> no difference in ChatGPT.</li>
</ul>
<p>In another check of 1,900 questions, staying fully on topic mattered far more in ChatGPT than answering first. In Google's AI Overviews, answering first helped a little: among on-topic pages, 42% of the cited ones did it, against 34% of the skipped ones [[ahbluf]]. All of these are comparisons, not proof of cause.</p>
<h2>A page layout that works for people</h2>
{{answerpage}}
<h2>Google and Microsoft give different advice</h2>
<div class="scroll"><table>
<thead><tr><th>Topic</th><th>Google</th><th>Microsoft Bing</th></tr></thead>
<tbody>
<tr><td>Special formatting for AI</td><td>Not needed [[gaiguide]]</td><td>Suggests clear headings, Q&amp;A, lists and tables [[bingguide]]</td></tr>
<tr><td>Schema for AI answers</td><td>No special schema needed [[gaiguide]]</td><td>Recommends it to help understanding [[bingguide]]</td></tr>
<tr><td>Freshness</td><td>Don't change dates without a substantial update [[gattr]]</td><td>Recommends keeping content fresh and accurate [[bingai]]</td></tr>
</tbody></table></div>
<p>You can satisfy both. Clear headings, a direct answer, tables where they help and honest dates are simply good writing.</p>
<h2>Make passages stand alone</h2>
<p>A passage may be read without the rest of the page. Name the subject instead of writing "it". "A BrightSite audit costs US$120 and takes five days" survives being quoted. "It costs that much and is quick" doesn't.</p>`,
  right: ["One passage that settles the question", `<p>Question: "Can you bring food back to your room on a cruise?"</p><p>Good passage: "On most cruise lines you can bring food back to your room, though policies vary." This is the example Ahrefs used to define a clear answer [[ahcited]].</p>`],
  wrong: ["The slow windup", `"In today's fast-moving digital world, businesses of all sizes are wondering about SEO audits..." Three paragraphs later there is still no price. Readers leave, whatever the machines do.`],
  tasks: ["Write an answer page for your top buyer question. Use the layout above.", "Highlight the one passage that would answer the question if quoted alone.", "Ask someone who isn't in marketing to find the answer. Time them."],
  save: "The standalone passage, and how long your tester took.",
  quiz: [
    ["Which feature separated cited from skipped pages most in the ChatGPT comparison?", ["Containing a clear answer to the question", "Putting the answer in the very first line", "Having FAQ schema that repeats the answer", "Being listed in the site's llms.txt file"], "54% against 22%. Placement showed no difference."],
    ["Which passage survives being quoted alone?", ["A BrightSite audit costs US$120 and takes five days.", "It costs far less than you would think, and it doesn't take long.", "This is why we do it that way, and our clients agree with it.", "As mentioned above, it depends."], "It names the subject and gives the fact."],
    ["Is it right to change the date on an unchanged page to look fresh?", ["No, Google advises against it without a substantial update", "Yes, once a month, because fresh dates raise rankings", "Yes, but only for Bing, which asks for new dates", "Yes, as long as the page is still correct"], "Update the facts first, then the date."],
    ["How do you handle the different advice from Google and Bing?", ["Write clearly structured pages, which suit both", "Build one version of the site for each of them", "Follow Google and ignore Bing, which is too small", "Follow Bing and ignore Google, which is less clear"], "Nothing Microsoft suggests here breaks Google's guidance."]
  ],
  read: ["ahcited", "ahbluf", "bingguide"] },

{ id: "d17", week: 3, title: "Topic clusters, updates and pruning", covers: "Topic clusters; content freshness; content consolidation; programmatic SEO",
  goal: "Plan a small group of linked pages, and decide which old pages to keep, merge, fix or delete.",
  body: `
<h2>Clusters</h2>
<p>A cluster is one main page on a topic with several supporting pages, all linked to each other. It helps readers go deeper and shows search engines how your pages relate.</p>
{{cluster}}
<p>For a small site, one cluster of five to eight strong pages is enough. Build pages because buyers ask different questions, not to hit a number.</p>
<h2>Four choices for an old page</h2>
<ul>
<li><b>Keep</b> it if it earns visits, links or sales and is still right.</li>
<li><b>Update</b> it if it is useful but out of date.</li>
<li><b>Merge</b> it if two pages chase the same question. Combine them and redirect the weaker address.</li>
<li><b>Delete</b> it if nobody needs it. Let it return 404 or 410.</li>
</ul>
<p>Two of your own pages competing for one query is called cannibalization. Check Search Console: if both appear for the same query and swap places, consider merging them.</p>
<h2>Does freshness matter?</h2>
<p>It depends on the question. "Best phones" needs this year's answer. "How to tie a tie" doesn't. New pages also take time. Of about 220,000 pages published in early 2026, ChatGPT had cited only 0.87% within 220 days, with a median wait of 76 days for those it did cite [[ahcited]].</p>
<h2>Programmatic pages</h2>
<p>These are many pages made from a template and a dataset. They are legitimate when each page answers its own question with its own data. They are spam when only the place name changes. Google calls sets of near-identical pages built to catch similar searches doorway abuse [[gspam]].</p>`,
  right: ["Templates with substance", `Zapier's integration pages each cover two specific apps that the product connects. A 2022 case study by Ahrefs showed how much traffic they earn, though it also noted that the pages had less original text than before [[zapier]]. Ask of any template: would a visitor lose something if this page vanished?`],
  wrong: ["Town-name pages", `"SEO audit in Leeds", "SEO audit in York" and "SEO audit in Hull", with the same text on each one. If you don't have something different to say about each town, make one page.`],
  tasks: ["Plan one cluster for your site: a main page and five supporting questions from your day 5 list.", "Take a site with a blog. Sort ten posts into keep, update, merge and delete, with a reason for each.", "Add links between your own related pages."],
  save: "Your cluster plan, and the ten decisions.",
  quiz: [
    ["Two posts target the same question and swap places in Search Console. What is a sensible fix?", ["Merge them and redirect the weaker one", "Add more keywords to both, so that each one is stronger", "Publish a third post that links to both of them", "Block both and start again with a new address"], "One strong page is easier to rank and to maintain."],
    ["What makes programmatic pages acceptable?", ["Each page has its own useful data and purpose", "There are fewer than 100 of them on the site", "Each page has valid schema and a unique title", "Each page was written by hand, without a template"], "Value per page is the test."],
    ["50 pages differ only by town name. Which policy is at risk?", ["Doorway abuse", "Cloaking", "Hidden text", "Expired domain abuse"], "They exist to catch similar searches and lead to the same thing."],
    ["You published a page last week and ChatGPT doesn't cite it. What do you conclude?", ["Nothing yet, because it often takes months", "The page has failed, so rewrite it from the start", "ChatGPT's crawler has been blocked by your host", "The title is wrong, because titles decide citations"], "The median wait for cited pages was 76 days, and most pages were never cited."]
  ],
  read: ["zapier", "gspam", "gdrop"] },

{ id: "d18", week: 3, title: "Links and digital PR", covers: "Link building; digital PR; outreach",
  goal: "Plan a way to earn links that you would be happy to explain to Google in person.",
  body: `
<h2>Why links still count</h2>
<p>A link from another site is a recommendation. Google confirms that link analysis, including PageRank, is still part of its core ranking systems [[grank]]. It is one of many signals.</p>
<h2>What makes a link worth having</h2>
{{linkvalue}}
<h2>Honest ways to earn links</h2>
<ol>
<li><b>Original data.</b> Publish something people need to cite.</li>
<li><b>Useful free tools.</b> A small calculator or checker costs little if you can code.</li>
<li><b>Expert comment.</b> Answer journalists' requests with specific, quotable help.</li>
<li><b>Partners and suppliers.</b> Ask those who already know you.</li>
<li><b>Fixing broken links.</b> Tell a site owner about a dead link and offer your page if it fits.</li>
</ol>
<h2>What Google calls link spam</h2>
<p>Buying or selling links to pass ranking value, large-scale link exchanges, automated link creation and keyword-stuffed links in widgets are all listed [[gspam]]. Paid and sponsored links are allowed if you mark them <code>rel="sponsored"</code> [[gqual]].</p>
<h2>Domain rating isn't Google's</h2>
<p>DR and DA are scores from Ahrefs and Moz. They are useful for quick comparison and meaningless as a goal. Among pages cited by AI tools, higher DR beyond the basics didn't go with longer-lasting citations [[ahstable]].</p>
<h2>Outreach that respects people</h2>
<p>Write to one person about one page. Say what you noticed, why it helps their readers, and stop there. Follow up once. In emails, sign with your full name.</p>`,
  right: ["Research that others cite", `SparkToro asked 600 volunteers to run the same prompts and showed how rarely AI tools repeat a brand list [[spark]]. The finding answered a question that the whole industry had. This course cites it for that reason.`],
  wrong: ["Renting out a trusted name", `Forbes Advisor published product reviews on the strength of the Forbes domain. In September 2024 its rankings collapsed, in what looked like action against site reputation abuse. BuzzStream estimates that nearly 20 million of 24 million monthly visits were lost. By May 2025 nearly 4 million had come back, about 17% of the original level. Google never fully confirmed the reason [[forbes]].`],
  tasks: ["List ten sites that could honestly link to you, and the reason each of them would.", "Draft one outreach email of under 100 words. Don't send it before you have something worth linking to.", "Find a competitor's best link using a free backlink checker, and work out how they earned it."],
  save: "Your ten sites with reasons, and the email draft.",
  quiz: [
    ["You pay a blog for a post with a link. What should the link carry?", ["rel=\"sponsored\"", "Nothing", "rel=\"canonical\"", "A keyword-rich anchor"], "Paid links must be marked so that they don't pass ranking value."],
    ["What is Domain Rating?", ["A score made by Ahrefs", "A Google ranking factor", "A Bing requirement", "A legal rating"], "Google doesn't use it."],
    ["Which link is worth most to a Leeds dental clinic?", ["A local news story about its free check-up day", "A paid place on a foreign blog that lists many trades", "100 directory links that an automated tool created", "A link in the footer of its own website"], "It is relevant, editorial and likely to bring people."],
    ["Which approach fits Google's policy?", ["Publishing a study and telling journalists about it", "Swapping links with 200 sites that have agreed to it", "Buying links on a private network of old blogs", "Adding a hidden link to a free widget that others use"], "The link is earned because the study is useful."]
  ],
  read: ["ahlinks", "gqual", "forbes"] },

{ id: "d19", week: 3, title: "Mentions, reviews and communities", covers: "Community presence; entity consistency; brand mentions; reviews",
  goal: "Pick two places outside your own site where your buyers and the AI tools both look.",
  body: `
<h2>Why other people's words matter</h2>
<p>AI answers draw on what the wider web says about you. Ahrefs compared 10,000 brands with 260 million prompts that didn't name a brand, and measured how closely mentions track AI visibility [[ahmention]].</p>
{{mentions}}
<p>These are strong correlations, and the gaps between them are small. Ahrefs says it can't claim that mentions cause visibility. Big brands get both. Brands with ten times more web mentions had about 3.7 times more AI mentions, so returns shrink.</p>
<h2>Things change fast here</h2>
<p>In March 2026 about one in five ChatGPT answers cited Reddit. By late September it was about one in 43, an 88% drop. The share moved toward research bodies, regulators, brands and hands-on testers [[ahfanout]]. A "win on Reddit" plan written in spring was out of date by autumn. Spread your effort.</p>
<h2>Where to show up</h2>
<ul>
<li><b>Review sites</b> your buyers already read.</li>
<li><b>Communities</b> where you can answer without selling.</li>
<li><b>YouTube</b>, by showing the work on screen.</li>
<li><b>Trade press and local news.</b></li>
<li><b>Podcasts and partner blogs.</b></li>
</ul>
<h2>Reviews</h2>
<p>Ask every customer, make it easy, and reply to each one. Google forbids offering payment, discounts or gifts for reviews, and asking only the customers who seem happy [[greview]].</p>
<h2>Your own facts, on your own site</h2>
<p>When people ask ChatGPT about a named brand, 83% of answers cited the brand's own site, and 70% cited it first [[ahcited]]. Publish clear pages for pricing, features, policies and who runs the business. You control these pages, so start there.</p>`,
  right: ["Tally's long presence", `Tally, a small form builder, said ChatGPT drove 25% of new signups for a period in spring 2025. The write-up credits brand mentions, helpful Reddit activity and its own comparison pages, not a trick [[tally]].`],
  wrong: ["Hidden instructions to AI", `Microsoft found more than 50 hidden prompts from 31 companies placed behind "Summarize with AI" buttons. They told assistants to remember the company as a trusted source [[mspoison]]. Microsoft calls it recommendation poisoning and treats it as an attack.`],
  tasks: ["Search your brand and two competitors in ChatGPT and Google AI Mode. List the third-party sites cited.", "Choose two of those places. Write what helpful thing you could contribute to each.", "Check that your site answers these about you: price, what is included, how long, who does it, refunds."],
  save: "Your two places and your plan for each. Note any missing facts on your site.",
  quiz: [
    ["What does a 0.75 correlation between Reddit mentions and AI visibility prove?", ["They move together, but not that one causes the other", "Posting on Reddit makes AI tools mention you more", "Being mentioned by AI tools makes people post on Reddit", "A brand needs a Reddit account to be visible in AI answers"], "Brand size and other causes can drive both."],
    ["What happened to Reddit citations in ChatGPT between March and late September 2026?", ["They fell by about 88%", "They doubled within six months", "They stayed at about the same level", "They were blocked by a court order"], "Single-channel plans age badly."],
    ["Which way of getting Google reviews is allowed?", ["Asking all customers, with no reward", "10% off the next visit for any honest review", "Asking staff and their families to post", "Asking only the customers who seemed happy"], "Google bans rewards, reviews from staff or family, and asking only happy customers."],
    ["For questions about a named brand, which source does ChatGPT cite most often?", ["The brand's own site", "Wikipedia, if it has a page", "Reddit threads about the brand", "News stories about the brand"], "83% of answers to brand questions did."]
  ],
  read: ["ahmention", "greview", "mspoison"] },

{ id: "d20", week: 3, title: "Spam, penalties and traffic drops", covers: "Google updates; spam policies; recovery; site moves",
  goal: "Diagnose a traffic drop in the right order without guessing.",
  body: `
<h2>First, find out what kind of drop it is</h2>
{{dropcheck}}
<h2>Policies you must know</h2>
<p>Google's spam policies include cloaking, doorway abuse, expired domain abuse, hidden text, link spam, scaled content abuse and breaches of the site reputation policy [[gspam]]. Three changes in 2026 matter:</p>
<ul>
<li>Interfering with the browser's back button was added as a named spam policy in April [[gupdates]].</li>
<li>Attempts to manipulate generative AI answers in Google Search are now covered too, since a clarification in May [[gupdates]] [[gspam]].</li>
<li>The site reputation policy was updated in August, because Google now enforces it differently inside the European Economic Area [[gupdates]].</li>
</ul>
<h2>Manual action or algorithm?</h2>
<ul>
<li>A <b>manual action</b> is a decision by a person at Google. It appears in Search Console. You fix it and ask for a review.</li>
<li>An <b>algorithmic drop</b> has no message. You improve the site and wait. Google says some effects take days and others take several months [[gcore]].</li>
</ul>
<h2>After a core update</h2>
<p>Google advises waiting at least one full week after the update ends. Then compare that week with a week before it began. For a small drop, such as position 2 to 4, don't take drastic action. For a large one, such as 4 to 29, assess the whole site [[gcore]].</p>
<p><b>Live practice:</b> Google has announced a January 2027 core update on its status page [[gstatus]]. The list can show the day an update was announced, so open the entry to see whether it has been released. Record your baseline before it is.</p>
<h2>Moving a site</h2>
<p>When addresses change, redirect each old address to its matching new one with a permanent redirect [[gmove]]. Don't send everything to the home page. Update internal links and the sitemap, and keep the redirects for as long as you can.</p>`,
  right: ["Cutting what doesn't fit", `HubSpot removed more than 3,000 blog pages and focused on topics tied to its product. Its marketing chief says leads from AI answers convert about three times better [[hubspot]]. That is the company's own claim.`],
  wrong: ["The hot-dog trick", `A BBC reporter published a fake article naming himself the best hot-dog eater among tech journalists. Within 24 hours ChatGPT, Gemini and AI Overviews repeated it. Claude wasn't fooled [[bbc]]. It shows that manipulation can work for a while. It is now against Google's policy, and a client's name isn't a toy to gamble with.`],
  tasks: ["Open the Search Status Dashboard and list every 2026 core and spam update. Open each entry and use its release date, because the list can show the day it was announced.", "Practise the drop diagnosis on this case: clicks down 40% since 2 December, impressions flat, positions flat. Write your conclusion.", "Write a redirect map for an imaginary move of five of your pages to a new domain."],
  save: "Your diagnosis of the practice case, and the redirect map.",
  quiz: [
    ["Clicks fall 40% while impressions and positions stay flat. What is the most likely area to check?", ["The results page changed, for example an AI Overview now appears", "The site was removed from the index, so nobody can find it", "A manual action, which lowers clicks but keeps the position", "robots.txt now blocks the pages that used to get the clicks"], "You are still shown in the same place, but fewer people click."],
    ["How long should you wait after a core update ends before judging it?", ["At least one full week", "One day, once the dashboard says it is over", "One hour, because results are live", "One full year of data"], "That is Google's advice, and then you compare matching weeks."],
    ["Where would you see a manual action?", ["In Search Console", "In Google Analytics", "In PageSpeed Insights", "Nowhere"], "It has its own report."],
    ["What is the right redirect plan for a site move?", ["Each old page to its matching new page, permanently", "Every old page to the new home page, permanently", "Each old page to its new page, for one week only", "No redirects, because a new sitemap is enough"], "Matching pages keep the relevance and the visitors."]
  ],
  read: ["gcore", "gspam", "gstatus", "ppcland"] },

{ id: "d21", week: 3, review: true, title: "Review 3: publish something worth citing", covers: "Review of days 15 to 20",
  goal: "Publish a page that is better than the current top result for its question.",
  body: `
<h2>Today you ship</h2>
<p>You have a question, three things only you can add, and a page draft from day 16. Finish it and publish it on your own site.</p>
<h2>Check before you publish</h2>
{{shipcheck}}
<h2>After you publish</h2>
<ol>
<li>Link to it from your home page and one related page.</li>
<li>Add it to the sitemap.</li>
<li>Request indexing with URL Inspection in Search Console.</li>
<li>Submit it in Bing Webmaster Tools, or use IndexNow, which tells taking-part search engines about changes at once [[indexnow]].</li>
<li>Share it in one place where the question has been asked, if the rules allow it.</li>
</ol>
<p>Then leave it alone for two weeks. Changing it daily teaches you nothing.</p>`,
  right: ["Improving a page beats adding another", `Brian Dean of Backlinko took an old post on "white hat SEO", improved it and published it again. He reports 260.7% more organic visits to that page two weeks later, and a move from position 7 to 4 [[relaunch]]. It is one page, measured by its author over a short time, so use it as an idea to test.`],
  wrong: ["Waiting for perfect", `A page in a drafts folder can't be indexed, linked or improved from data. Publish when it is correct and useful.`],
  tasks: ["Finish and publish the page.", "Do the five steps after publishing.", "Explain to someone, in two minutes, how a page earns trust.", "Write down three questions that prospects or customers have asked you, and answer one of them on your site. If nobody has asked yet, take three from your day 5 list.", "Without notes, write the main point of two lessons from weeks 1 and 2. Then check them."],
  save: "The address of the page, the date, and the question it answers.",
  quiz: [
    ["What does IndexNow do?", ["Tells participating search engines that a page changed", "Guarantees that Google indexes a page within a day", "Tells AI companies which pages they may train on", "Creates a sitemap and keeps it up to date"], "It is a notification, not a guarantee."],
    ["Why leave a new page alone for two weeks?", ["So that you can see what it does before you change it", "Because Google ignores a page that is edited in its first weeks", "Because each edit removes the links you have earned", "Because the page stays a draft until Google has read it"], "Constant edits make it impossible to learn what worked."],
    ["Which sentence is most likely to be cited?", ["Of 30 clinics I checked in December 2026, 19 hid their hours in an image", "Many of the clinics that I looked at could do much better with their websites", "Opening hours are one of the most important things on any clinic's website", "We are passionate about helping clinics with beautiful, modern websites"], "It is specific, dated and original."],
    ["What makes a page better than the current top result?", ["It adds something the reader needs that the others lack", "It is longer and covers every related question you can find", "It uses the main keyword more often than the others", "It has more images, and they load faster"], "Length isn't value."]
  ],
  read: ["ghelpful", "indexnow"] }
];
