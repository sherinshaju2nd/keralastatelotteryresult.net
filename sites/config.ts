/** Name, look, URL pattern, search focus and wording of keralastatelotteryresult.net. */

export type SiteId = "state";

export interface FaqItem {
  q: string;
  a: string;
}

export interface SiteConfig {
  id: SiteId;
  domain: string;
  name: string;
  shortName: string;
  tagline: string;
  /** Added to lottery slugs so every site has its own URL pattern (/karunya-jackpot-result …). */
  slugSuffix: string;
  colors: { brand: string; brandDark: string; accent: string; paper: string; ink: string };
  /** Which optional page furniture this site uses. */
  layout: {
    /** Prize tiers as number blocks, or as one ruled table. */
    tiers: "blocks" | "table";
    /** Seven-day strip above draw pages. */
    weekStrip: boolean;
    /** Standing list of lotteries beside the page. */
    sidebar: boolean;
    /** Fixed navigation bar at the bottom on phones. */
    bottomNav: boolean;
    /** "Not the official site" line above the header. */
    notice: boolean;
  };
  /** Letters drawn inside the icon. */
  monogram: string;
  seo: {
    homeTitle: string;
    /** Opens the daily homepage title: "<phrase> 17.12.2026: Karunya Plus KN-654 Live". */
    homePhrase: string;
    homeDescription: string;
    titleSuffix: string;
    /**
     * Daily homepage title and description. Take "{phrase}" (homePhrase), "{name}" (lottery and draw
     * number), "{numeric}" (19.12.2026), "{dashed}" (19-12-2026), "{date}" and "{weekday}".
     */
    homeTitleToday: string;
    homeDescriptionToday: string;
    keywords: string[];
    /** "{lottery}", "{code}", "{date}" and "{numeric}" (16.12.2026) are replaced. */
    lotteryTitle: string;
    lotteryDescription: string;
    drawTitle: string;
    drawDescription: string;
    /** Before the draw. Also takes "{weekday}", "{time}" and "{jackpot}". */
    upcomingTitle: string;
    upcomingDescription: string;
    upcomingLead: string;
    /** Takes "{date}", "{numeric}" (16.12.2026) and "{weekday}". */
    yesterdayTitle: string;
    yesterdayDescription: string;
    /** Takes "{month}". */
    chartTitle: string;
    chartDescription: string;
    /** Takes "{year}". */
    bumperTitle: string;
    bumperDescription: string;
  };
  home: {
    heading: string;
    lead: string;
    aboutHeading: string;
    aboutParagraphs: string[];
    faqHeading: string;
    faq: FaqItem[];
  };
  about: string[];
  nav: { results: string; check: string; schedule: string; lotteries: string };
}

export const site: SiteConfig = {
  id: "state",
  domain: "keralastatelotteryresult.net",
  name: "Kerala State Lottery Result",
  shortName: "State Lottery Result",
  tagline: "Complete prize lists for every Kerala State lottery draw",
  slugSuffix: "-lottery-result",
  colors: { brand: "#1B2A4E", brandDark: "#111B36", accent: "#8A2638", paper: "#FFFFFF", ink: "#141A2B" },
  layout: { tiers: "table", weekStrip: false, sidebar: true, bottomNav: false, notice: true },
  monogram: "KS",
  seo: {
    homeTitle: "LIVE Kerala State Lottery Result Today 3 PM – Full List",
    homePhrase: "Kerala State Lottery Result Today",
    homeDescription:
      "Kerala State lottery result today at 3 PM with the complete prize list: 1st to 9th prize, consolation numbers and amounts. Yesterday's result and chart included.",
    titleSuffix: "Kerala State Lottery Result",
    homeTitleToday: "LIVE {phrase} {numeric} | {name}",
    homeDescriptionToday:
      "Kerala State lottery result today live from 3 PM, {weekday} {numeric}: {name} full prize list, 1st to 9th prize numbers, amounts and yesterday's result.",
    keywords: [
      "kerala state lottery result",
      "kerala state lottery result today",
      "kerala state today lottery result",
      "kerala state lotteries result",
      "kerala state lotteries result today",
      "kerala state lottery result live",
      "kerala state lottery result today 3pm",
      "kerala state lottery result yesterday",
      "kerala lottery result today",
      "kerala lottery result today live",
      "kerala lottery result yesterday",
      "kerala lottery chart",
      "kerala lottery monthly chart",
      "statelottery kerala gov in result",
      "kerala lottery prize list",
      "kerala lottery result",
      "kerala lottery",
      "kerala lottery results chart",
      "kerala result",
      "kerala lottery today",
      "kerala lottery result today 3pm",
      "kerala lottery result today live 3pm",
      "kl result today",
      "kerala jackpot result today",
      "karunya lottery result today",
      "karunya lottery result",
      "sthree sakthi lottery result today",
      "karunya plus lottery result today",
      "kerala chart",
      "kerala state lottery",
      "kerala lottery live",
      "kerala lottery ticket today",
      "kerala lottery weekly chart",
      "kerala result today",
      "kl lottery results",
      "suvarna keralam lottery result",
      "bhagyathara lottery result",
      "samrudhi lottery result",
      "kerala bumper lottery result",
      "kerala lottery ticket result",
    ],
    lotteryTitle: "{lottery} Lottery Result Today Live – Kerala State Lottery",
    lotteryDescription:
      "{lottery} Kerala State lottery result with the full list of winning numbers for every prize tier, plus earlier {lottery} draws.",
    drawTitle: "{lottery} {code} Lottery Result {date} – Full List",
    drawDescription:
      "Kerala State lottery {lottery} {code} result {date} ({numeric}): full list of winning numbers from the 1st prize to the 9th prize with amounts.",
    upcomingTitle: "{lottery} {code} Lottery Result {date} – Date and Prize",
    upcomingDescription:
      "Kerala State lottery {lottery} {code}: draw on {weekday}, {date} at {time}, first prize {jackpot}. Prize structure now, the full result list after the draw.",
    upcomingLead:
      "{lottery} {code} is drawn on {weekday}, {date} at {time}. This page lists the prize structure before the draw and the complete result sheet after it.",
    yesterdayTitle:
      "Kerala State Lottery Result Yesterday – {date}",
    yesterdayDescription:
      "Kerala State lottery result yesterday, {weekday} {date} ({numeric}): complete prize list from the 1st prize to the 9th prize.",
    chartTitle:
      "Kerala State Lottery Result Chart {month}",
    chartDescription:
      "Kerala State lottery result chart, {month}: all draws of the month with draw number, date and first prize ticket.",
    bumperTitle:
      "Kerala State Bumper Lottery {year} – Dates and Prize List",
    bumperDescription:
      "Kerala State bumper lottery {year}: draw dates, first prizes, ticket price list and the result of each bumper draw.",
  },
  home: {
    heading: "Kerala State lottery result",
    lead: "The whole result sheet on one page: every prize tier, every winning number, with the prize amount beside it.",
    aboutHeading: "Reading the result sheet",
    aboutParagraphs: [
      "A Kerala State lottery result has up to ten prize tiers. The 1st, 2nd and 3rd prizes and the consolation prize are full ticket numbers with a series, such as DN 814011. They are won only by that exact ticket.",
      "From the 4th prize down, the result lists four-digit numbers. If the last four digits of your ticket match one of them, you win that prize whatever your series is.",
      "Numbers on this site are arranged in ascending order within each tier, the same way the Directorate prints them, so a long list can be scanned quickly. The Kerala Government Gazette remains the final authority for every claim.",
    ],
    faqHeading: "Kerala State lottery result: common questions",
    // {lottery}, {code}, {weekday}, {date} and {time} are today's draw (see getHomeFaq). On a holiday
    // the first two answers are replaced by the notice. "Jackpot" only ever means a draw's 1st prize.
    faq: [
      {
        q: "Which Kerala State lottery is drawn today?",
        a: "{lottery} {code}, on {weekday}, {date}. The draw begins at {time} at Gorky Bhavan, Thiruvananthapuram, and the full prize list fills in on this page from the 1st prize down to the 9th.",
      },
      {
        q: "When is the full Kerala State lottery result list ready?",
        a: "The 1st prize is read out within minutes of the {time} start. The complete list, ending with the four-digit numbers of the lowest prize, normally follows in about an hour.",
      },
      {
        q: "Is this the official Kerala lottery website?",
        a: "No. This is an independent site that republishes results for convenience. The official sources are the Directorate of Kerala State Lotteries and the Kerala Government Gazette.",
      },
      {
        q: "What do the letters and numbers in a draw code mean?",
        a: "The letters identify the lottery and the number counts its draws. DL-82, for example, is the 82nd Dhanalekshmi draw.",
      },
      {
        q: "Is \"jackpot\" the name of a Kerala lottery?",
        a: "No. People often say jackpot when they mean the 1st prize of a draw. Every lottery the department runs has its own name, such as {lottery}; there is no lottery called jackpot.",
      },
      {
        q: "Which prizes can an agent pay directly?",
        a: "Prizes up to ₹5,000 can be collected from any authorised lottery agent in Kerala. Larger prizes are claimed from the District Lottery Office, the Directorate, or through a bank.",
      },
      {
        q: "How long do I have to claim a prize?",
        a: "Usually 30 days from the draw date; the exact period is printed on the back of the ticket. Submit the original ticket with your name, address and signature on the reverse.",
      },
      {
        q: "Can Kerala State lottery tickets be bought online?",
        a: "No. The department sells paper tickets only, through authorised agents and sellers in Kerala. An app or website offering tickets or \"guaranteed\" numbers is not official.",
      },
      {
        q: "Does any number, app or method improve the chance of winning?",
        a: "No. Every prize is decided by a random draw held in public, so past results say nothing about the next one.",
      },
      {
        q: "When did the Kerala State lottery begin?",
        a: "The Kerala State Lotteries Department was formed on 1 September 1967, the first in India run by a state government. Its first ticket went on sale on 1 November 1967, Kerala Piravi day.",
      },
      {
        q: "How many bumper draws are held in a year?",
        a: "Six: Christmas-New Year, Summer, Vishu, Monsoon, Thiruvonam (Onam) and Pooja. Each is listed with its usual month further up this page.",
      },
    ],
  },
  about: [
    "Kerala State Lottery Result is an independent reference for the full prize list of each Kerala State lottery draw.",
    "Every result is laid out as a table so that long lists of four-digit numbers are easy to scan, and each lottery has its own page with earlier draws.",
    "This website is privately run. It is not operated by, endorsed by or affiliated with the Government of Kerala or the Directorate of Kerala State Lotteries, and it does not sell tickets.",
  ],
  nav: { results: "Result archive", check: "Ticket check", schedule: "Draw schedule", lotteries: "Lotteries" },
};
