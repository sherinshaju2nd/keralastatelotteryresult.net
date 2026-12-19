import { ALL_LOTTERIES } from "@/lib/lotteries";
import { absoluteUrl, lotteryPath, site } from "@/lib/site";

export const revalidate = 86400;

/** llms.txt: a short, plain description of the site for AI assistants and answer engines. */
export const GET = (): Response => {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.tagline}. An independent website for Kerala State lottery result sheets, with no affiliation to the Government of Kerala or the Directorate of Kerala State Lotteries. It neither sells tickets nor predicts numbers.`,
    "",
    "## Key facts",
    "- One Kerala State lottery draw is held each day at Gorky Bhavan, Thiruvananthapuram: 3:00 PM IST for weekly lotteries and 2:00 PM IST for bumpers.",
    "- Weekly draws, Sunday to Saturday: Samrudhi, Bhagyathara, Sthree Sakthi, Dhanalekshmi, Karunya Plus, Suvarna Keralam, Karunya.",
    "- Every result sheet is checked against the Kerala Government Gazette, which is the official record.",
    "",
    "## Main pages",
    `- [Today's result](${absoluteUrl("/")})`,
    `- [Yesterday's result](${absoluteUrl("/yesterday")})`,
    `- [Result chart by month](${absoluteUrl("/results")})`,
    `- [Kerala State bumper lottery dates and result sheets](${absoluteUrl("/bumper")})`,
    `- [Weekly draw schedule](${absoluteUrl("/schedule")})`,
    `- [Ticket number check](${absoluteUrl("/check-ticket")})`,
    `- [Latest results feed (RSS)](${absoluteUrl("/feed.xml")})`,
    "",
    "## Lotteries",
    ...ALL_LOTTERIES.map(({ code, name, day, jackpot }) => `- [${name}](${absoluteUrl(lotteryPath(code))}): drawn ${day}, 1st prize ${jackpot}`),
    "",
    "## Draw pages",
    `Each draw has one page at ${absoluteUrl(lotteryPath("KR"))}/YYYY-MM-DD, listing the 1st prize ticket and the full prize list.`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
