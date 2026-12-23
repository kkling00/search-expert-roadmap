// State of search (figures as of 23 December 2026) and the forecast.
export const STATE = {
  share: { title: "AI platforms' share of website visits, 2026",
    points: [["Jan", .31], ["Feb", .34], ["Mar", .34], ["Apr", .33], ["May", .40], ["Jun", .74], ["Jul", .69], ["Aug", .93], ["Sep", 1.08], ["Oct", 1.10], ["Nov", 1.18]],
    note: "Percent of visits across 101,574 sites. Organic search sent 37.6% in November. Source: [[seranking]]" },
  who: [["ChatGPT", 95.66, "95.7%"], ["Gemini", 3.29, "3.3%"], ["Perplexity", .64, "0.6%"], ["Claude", .22, "0.2%"], ["Meta AI", .11, "0.1%"]],
  clicks: [["Randomized experiment, 2026: organic clicks", 39.8, "-39.8%"], ["Ahrefs, Dec 2025: position one click rate", 58, "-58%"], ["Pew, Mar 2025: visits with a click, 15% to 8%", 47, "-47%"]],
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
    ["3 Jun", "UK regulator orders Google to offer publishers an AI opt-out", "cma"], ["31 Aug", "Search Console's Generative AI report is available worldwide", "gaiperf"], ["Sep", "Google confirms a pilot that pays some publishers for use in AI answers", "techtimes"], ["30 Sep", "US judge dismisses publishers' cases over AI Overviews", "techtimes"],
    ["10 Nov", "Eligible businesses can claim a profile in ChatGPT. Core update begins the same day.", "oaibiz"], ["24 Nov", "Google announces a December core update in advance", "decupdate"], ["1 Dec", "Search Console adds AI clicks, click rate and query groups", "gupdates"], ["2 Dec", "December core update is released. Google confirms it only on 16 December.", "decupdate"], ["16 Dec", "Google announces a January 2027 core update", "gstatus"]
  ],
  stop: [["llms.txt as a ranking tool", "Google says it isn't needed, and almost nobody requests it", "[[gaiguide]] [[ahllms]]"], ["FAQ schema for Google rich results", "Google stopped showing them in May 2026", "[[gupdates]]"], ["Reddit as the main ChatGPT plan", "Its citations fell 88% in six months", "[[ahfanout]]"], ["Mass AI articles", "Scaled content abuse, and the traffic doesn't last", "[[gspam]] [[heist]]"], ["\"Rank tracking\" inside ChatGPT", "Lists almost never repeat", "[[spark]]"]]
};
// p = probability in percent. These are judgements, not measurements.
export const FORECAST = [
  { p: 95, by: "End of 2027", t: "Organic search still sends more website visits than all AI platforms combined",
    why: "In November 2026 the gap was about 32 to 1. Even if the AI share grew fourfold in 2027, as it nearly did over the past year, it would still be far behind [[seranking]].",
    against: "Growth could speed up, and organic visits are falling at the same time.", wrong: "SE Ranking or a similar panel shows AI referrals above organic search in any month of 2027.",
    act: "Keep SEO as the base of every offer." },
  { p: 90, by: "End of 2027", t: "A ranked list of web pages is still one tap away or closer on Google",
    why: "Ads, habits and publishers depend on it. Duane Forrester, who sells measurement software, also expects the ranked page to persist, though mostly as a legacy screen [[sej27]].",
    against: "Google may hide it deeper as people get used to AI Mode.", wrong: "On 31 December 2027, for more than half of 20 fixed searches, signed out in the US, reaching a ranked list of web pages takes more than one tap.",
    act: "Don't throw away rank tracking yet." },
  { p: 75, by: "End of 2027", t: "Google takes new, visible action against AI-answer manipulation, such as fake \"best of\" lists",
    why: "The spam policy has covered AI answers since May 2026 [[gupdates]]. The weakness has been shown in public [[bbc]], and self-promoting lists are already under study [[lists]].",
    against: "Google rarely confirms specific actions, so it may happen without proof.", wrong: "Between 24 December 2026 and 31 December 2027, no Google policy page, blog post or status note names a new rule or action against manipulating AI answers. A routine spam update doesn't count.",
    act: "Never sell fake lists or planted mentions." },
  { p: 55, by: "End of 2027", t: "A large study finds that pages with original data are cited more in AI answers than similar pages without it",
    why: "Google's guide points to content that isn't a commodity [[gaiguide]]. ChatGPT's citations moved toward research bodies, brands and hands-on testers [[ahfanout]].",
    against: "Big brands may win anyway, whatever they publish. Nobody may run the study properly.", wrong: "No study published between 24 December 2026 and 31 December 2027, with 1,000 or more pages and its method shown, finds this. Original data means figures the page's owner collected.",
    act: "Publish one small original study a month." },
  { p: 50, by: "End of 2027", t: "AI platforms send more than 2.5% of website visits",
    why: "The share rose from 0.32% to 1.18% in the year to November 2026 [[seranking]]. It needs to grow about 2.1 times in 13 months.",
    against: "Growth slowed in the autumn. At the September to November pace, the share would reach only about 1.8% to 2.1% by December 2027 (my calculation). ChatGPT made up about 96% of the visits, so one product change could cut them.", wrong: "The same panel shows 2.5% or less in December 2027. If it stops publishing, use the closest panel and say so.",
    act: "Set up AI traffic tracking for every client now, so there is a history." },
  { p: 30, by: "End of 2027", t: "A normal US Google search opens as an AI conversation by default",
    why: "Google already sends follow-up questions from Overviews into AI Mode [[io26]]. Reports describe its May 2026 change as combining the two [[tnw]], and it told investors it is building one seamless experience [[q3call]].",
    against: "AI Mode earns less per query for now [[q3call]], and regulators are watching.", wrong: "On 31 December 2027, fewer than half of 20 fixed searches, signed out on a US computer, open that way.",
    act: "Learn long, conversational queries. Stop reporting on ten blue links alone." },
  { p: 25, by: "End of 2027", t: "Search Console reports brand mentions in Google's AI answers, not only links and clicks",
    why: "Google added clicks, click rate and query groups to its AI reporting within months [[gupdates]], and mentions hold steadier than citations [[ahstable]].",
    against: "Google has always reported on links to your pages, not on names.", wrong: "No such report by 31 December 2027.",
    act: "Count mentions by hand, and report the number of runs with them." },
  { p: 20, by: "End of 2027", t: "A court or regulator outside the UK orders Google to give publishers a separate AI opt-out or payment",
    why: "The UK did it in June 2026 [[cma]], and a European Commission investigation is open [[techtimes]].",
    against: "US cases were dismissed in September 2026. Google is also testing payments to some publishers, which may satisfy regulators [[techtimes]], and it already offers its opt-out worldwide [[gcontrols]].", wrong: "By 31 December 2027, no court or regulator outside the UK has issued a binding order that makes Google offer a separate AI opt-out or pay publishers for AI use.",
    act: "Tell publisher clients that a control already exists in Search Console [[gcontrols]]." },
  { p: 10, by: "End of 2027", t: "A major shop platform reports that AI agents complete at least 5% of its orders",
    why: "UCP, ACP and WebMCP all exist, and Google has a waitlist open [[ucp]] [[acp]] [[webmcp]].",
    against: "All AI platforms together sent only 1.18% of visits in November [[seranking]]. OpenAI stepped back from its first checkout [[techcrunch]]. Trust and refunds are unsettled.", wrong: "No such report by 31 December 2027.",
    act: "Offer accessible forms and clean product data now. Don't sell agent projects yet." }
];
