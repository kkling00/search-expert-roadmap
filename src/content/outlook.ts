// State of search (figures as of 23 December 2026) and the forecast.
export const STATE = {
  share: { title: "AI platforms' share of website visits, 2026",
    points: [["Jan", .31], ["Feb", .34], ["Mar", .34], ["Apr", .33], ["May", .40], ["Jun", .74], ["Jul", .69], ["Aug", .93], ["Sep", 1.08], ["Oct", 1.10], ["Nov", 1.18]],
    note: "Percent of visits across 101,574 sites. Organic search sent 37.6% in November. Source: [[seranking]]" },
  who: [["ChatGPT", 95.66, "95.7%"], ["Gemini", 3.29, "3.3%"], ["Perplexity", .64, "0.6%"], ["Claude", .22, "0.2%"], ["Meta AI", .11, "0.1%"]],
  clicks: [["Randomized experiment, 2026: organic clicks", 38, "-38%"], ["Ahrefs, Dec 2025: position one click rate", 58, "-58%"], ["Pew, Mar 2025: visits with a click, 15% to 8%", 47, "-47%"]],
  engines: [
    ["Google AI Overviews", "Part of normal results. Built on core ranking. Reaches ordinary searchers without them asking for AI.", "Indexing, snippets allowed, strong pages for the smaller searches", "[[gaiguide]]"],
    ["Google AI Mode", "Over one billion monthly users. Queries are about three times longer than normal ones.", "The same, plus depth and clear facts about price, place and limits", "[[io26]] [[q3call]]"],
    ["ChatGPT", "1.2 billion weekly users, by OpenAI's count. Uses its own index and other providers. Searches only for some questions.", "Allow OAI-SearchBot, clear answers, facts on your own site", "[[oaibiz]] [[ahfanout]]"],
    ["Bing and Copilot", "Small in visits, but the most open with its data", "Bing Webmaster Tools, IndexNow", "[[bingai]]"],
    ["Perplexity and Claude", "Small in visits. Both publish their bot rules, and neither publishes how it ranks sources.", "Allow their search bots", "[[pplxbots]] [[antbots]]"]
  ],
  timeline: [
    ["5 Feb", "Discover update begins", "gstatus"], ["10 Feb", "Microsoft reports hidden prompts meant to bias AI assistants", "mspoison"], ["18 Feb", "BBC reporter fools ChatGPT and Google's AI with one fake page", "bbc"],
    ["24 Mar", "OpenAI steps back from Instant Checkout. Google spam update begins.", "techcrunch"], ["27 Mar", "March core update begins", "gstatus"], ["13 Apr", "Back button hijacking becomes a named spam policy", "gupdates"],
    ["7 May", "FAQ rich results stop appearing in Google", "gupdates"], ["15 May", "Google publishes its AI optimization guide, and spam policies now name AI answers", "gupdates"], ["21 May", "May core update begins", "gstatus"],
    ["3 Jun", "UK regulator orders Google to offer publishers an AI opt-out", "uprise"], ["31 Aug", "Search Console's Generative AI report is available worldwide", "gaiperf"], ["30 Sep", "US judge dismisses publishers' cases over AI Overviews", "techtimes"],
    ["10 Nov", "Businesses can claim a profile in ChatGPT. Core update begins the same day.", "oaibiz"], ["24 Nov", "December core update begins", "gstatus"], ["1 Dec", "Search Console adds AI clicks, click rate and query groups", "gupdates"], ["16 Dec", "Google lists a January 2027 core update", "gstatus"]
  ],
  stop: [["llms.txt as a ranking tool", "Google says it isn't needed, and almost nobody requests it", "[[gaiguide]] [[ahllms]]"], ["FAQ schema for Google rich results", "Google stopped showing them in May 2026", "[[gupdates]]"], ["Reddit as the main ChatGPT plan", "Its citations fell 88% in six months", "[[ahfanout]]"], ["Mass AI articles", "Scaled content abuse, and the traffic doesn't last", "[[gspam]] [[heist]]"], ["\"Rank tracking\" inside ChatGPT", "Lists almost never repeat", "[[spark]]"]]
};
// p = probability in percent. These are judgements, not measurements.
export const FORECAST = [
  { p: 95, by: "End of 2027", t: "Organic search still sends more website visits than all AI platforms combined",
    why: "In November 2026 the gap was about 32 to 1. Even if the AI share grew fourfold in 2027, as it nearly did over the past year, it would still be far behind [[seranking]].",
    against: "Growth could speed up, and organic visits are falling at the same time.", wrong: "SE Ranking or a similar panel shows AI referrals above organic search in any month of 2027.",
    act: "Keep SEO as the base of every offer." },
  { p: 85, by: "End of 2027", t: "AI platforms send more than 2.5% of website visits",
    why: "The share rose from 0.32% to 1.18% in the year to November 2026 [[seranking]]. It only needs to double again.",
    against: "ChatGPT made up about 96% of it, so one product change could cut it. Better answers may also mean fewer clicks.", wrong: "The same panel shows 2.5% or less in December 2027.",
    act: "Set up AI traffic tracking for every client now, so there is a history." },
  { p: 80, by: "End of 2027", t: "Google merges AI Overviews and AI Mode into one main search experience in the US",
    why: "Google already sends follow-up questions from Overviews into AI Mode [[io26]], and told investors it is building one seamless experience across Overviews, AI Mode and traditional search [[q3call]].",
    against: "AI Mode earns less per query for now [[q3call]], and regulators are watching.", wrong: "Both still exist as clearly separate products in the US at the end of 2027.",
    act: "Learn long, conversational queries. Stop reporting on ten blue links alone." },
  { p: 75, by: "End of 2027", t: "Ordinary ranked results still exist and remain one tap away or closer",
    why: "Ads, habits and publishers depend on them. An independent forecast also expects both surfaces to run side by side [[sej27]].",
    against: "Google may hide them deeper as people get used to AI Mode.", wrong: "Google removes the ranked Web results from its main interface.",
    act: "Don't throw away rank tracking yet." },
  { p: 75, by: "End of 2027", t: "Google takes visible action against AI-answer manipulation, such as fake \"best of\" lists",
    why: "The spam policy has covered AI answers since May 2026 [[gupdates]]. The weakness has been shown in public [[bbc]], and self-promoting lists are already under study [[lists]].",
    against: "Google rarely confirms specific actions, so it may happen without proof.", wrong: "No named policy change, spam update note or widely confirmed action by December 2027.",
    act: "Never sell fake lists or planted mentions. They are a debt with interest." },
  { p: 65, by: "End of 2027", t: "Proof of first-hand work becomes the main difference between pages that win and pages that don't",
    why: "Google's guide points to content that isn't a commodity [[gaiguide]]. ChatGPT's citations moved toward research bodies, brands and hands-on testers [[ahfanout]].",
    against: "Big brands may win anyway, whatever they publish.", wrong: "Independent studies in 2027 find no link between original data and citations or rankings.",
    act: "Publish one small original study a month." },
  { p: 60, by: "End of 2027", t: "Mentions replace links as the measure clients ask about first",
    why: "Mentions hold steadier than citations [[ahstable]] and track AI visibility closely [[ahmention]].",
    against: "Sales still get traced to clicks, and mention data comes from vendors using samples.", wrong: "Search Console and the major tools still lead with links and clicks, and mention reports stay a niche.",
    act: "Report both, with the number of runs shown." },
  { p: 45, by: "End of 2027", t: "Buying through an AI agent becomes normal for small shops",
    why: "UCP, ACP and WebMCP all exist, and Google has a waitlist open [[ucp]] [[acp]] [[webmcp]].",
    against: "OpenAI already stepped back from its first checkout [[techcrunch]]. Trust, refunds and standards are unsettled.", wrong: "For this to be right, a major shop platform must report that agents complete at least 5% of its orders. Below that, I was wrong.",
    act: "Offer accessible forms and clean product data now. Don't sell agent projects yet." },
  { p: 40, by: "End of 2027", t: "A court or regulator outside the UK forces Google to give publishers a separate AI opt-out or payment",
    why: "The UK did it in June 2026, and a European Commission investigation is open [[uprise]] [[techtimes]].",
    against: "US cases were dismissed in September 2026 [[techtimes]], and these processes are slow.", wrong: "No binding order outside the UK by December 2027.",
    act: "Tell publisher clients that a control already exists in Search Console [[gcontrols]]." }
];
