/**
 * The long homepage text of keralastatelotteryresult.net, filled with today's draw. Its angle is
 * the complete Kerala State lottery result sheet: every prize tier from the 1st to the 9th, how each
 * one is matched and where it is claimed. "Jackpot" only ever means the 1st prize of a draw here,
 * never the name of a lottery.
 */
import type { ReactNode } from "react";
import Link from "@/components/Link";
import { describePostponed } from "@/components/StatusBadge";
import { getDrawTitle, hasFirstPrize } from "@/lib/draws";
import type { HomeData } from "@/lib/home";
import { formatDate, formatWeekday } from "@/lib/i18n/format";
import { t } from "@/lib/i18n/t";
import { WEEKLY_LOTTERIES, getWeeklyLotteryForDate } from "@/lib/lotteries";
import { formatAmount, getPrizeTiers, type PrizeTier } from "@/lib/prizes";
import { lotteryPath } from "@/lib/site";
import { DRAW_START_MINUTES, formatDrawTime, formatNumericDate } from "@/lib/time";

/** The Directorate's own result page. */
const OFFICIAL_RESULTS_URL = "https://statelottery.kerala.gov.in/index.php/lottery-result-view";

const CRORE_WORDS: Record<number, string> = { 1: "one", 10: "ten", 12: "twelve", 25: "twenty-five", 30: "thirty" };

/** "₹1 Crore" → "₹1 crore (₹1,00,00,000, one crore rupees)". Anything else is returned as it is. */
const spellPrize = (amount: string): string => {
  const match = amount.match(/([\d.]+)\s*crore/i);
  if (!match) return amount;
  const crore = Number(match[1]);
  const figure = new Intl.NumberFormat("en-IN").format(Math.round(crore * 10_000_000));
  const words = CRORE_WORDS[crore];
  return `₹${match[1]} crore (₹${figure}${words ? `, ${words} crore rupees` : ""})`;
};

/** Rupees in "₹1,00,00,000" or "₹1 Crore", or NaN. */
const rupees = (amount: string): number => {
  const crore = amount.match(/([\d.]+)\s*crore/i);
  if (crore) return Math.round(Number(crore[1]) * 10_000_000);
  const digits = amount.replace(/[^\d]/g, "");
  return digits ? Number(digits) : Number.NaN;
};

/** "19 December 2026 · 1:42 PM IST": when this copy of the page was built. */
const builtAt = (now: Date): string => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(now);
  const part = (type: Intl.DateTimeFormatPartTypes): string => parts.find((entry) => entry.type === type)?.value ?? "";
  return `${part("day")} ${part("month")} ${part("year")} · ${part("hour")}:${part("minute")} ${part("dayPeriod").toUpperCase()} IST`;
};

type TierKey = PrizeTier["key"];

interface TierInfo {
  key: TierKey;
  label: string;
  /** How a ticket has to match this tier. */
  match: string;
}

const TIERS: TierInfo[] = [
  { key: "1st", label: "1st prize", match: "Series letters and all six digits" },
  { key: "consolation", label: "Consolation prize", match: "Same six digits as the 1st prize, any other series" },
  { key: "2nd", label: "2nd prize", match: "Series letters and all six digits" },
  { key: "3rd", label: "3rd prize", match: "Series letters and all six digits" },
  { key: "4th", label: "4th prize", match: "Last four digits, any series" },
  { key: "5th", label: "5th prize", match: "Last four digits, any series" },
  { key: "6th", label: "6th prize", match: "Last four digits, any series" },
  { key: "7th", label: "7th prize", match: "Last four digits, any series" },
  { key: "8th", label: "8th prize", match: "Last four digits, any series" },
  { key: "9th", label: "9th prize", match: "Last four digits, any series" },
];

const BUMPERS: ReadonlyArray<{ name: string; months: string; occasion: string; edition: string }> = [
  {
    name: "Christmas-New Year Bumper",
    months: "January – February",
    occasion: "Christmas and New Year",
    edition: "BR-113 (2026-27): ₹25 crore 1st prize, draw set for 1 February 2027",
  },
  { name: "Summer Bumper", months: "March", occasion: "Summer holidays", edition: "Check the department's notification for this year's edition" },
  { name: "Vishu Bumper", months: "April – May", occasion: "Vishu, the Malayalam new year", edition: "BR-109 (2026): ₹12 crore 1st prize, drawn 23 May 2026" },
  { name: "Monsoon Bumper", months: "June – July", occasion: "The monsoon", edition: "BR-110 (2026): ₹10 crore 1st prize" },
  { name: "Thiruvonam Bumper", months: "September – early October", occasion: "Onam", edition: "2026 edition: ₹30 crore 1st prize, drawn 26 September 2026" },
  { name: "Pooja Bumper", months: "October – December", occasion: "Pooja and Navaratri", edition: "BR-112 (2026): ₹12 crore 1st prize, drawn 28 November 2026" },
];

const Part = ({ id, title, children, className = "prose" }: { id: string; title: string; children: ReactNode; className?: string }) => (
  <section className={className} aria-labelledby={id}>
    <h2 id={id}>{title}</h2>
    {children}
  </section>
);

/** Short introduction right under the banner. */
export const StateIntro = ({ data }: { data: HomeData }) => {
  const { today, todayLottery, todayCode } = data;
  return (
    <section className="prose state-intro" aria-label={t("About this page")}>
      <p>
        {t(
          "This page carries the Kerala State lottery result today for {weekday}, {date} ({numeric}): the {name} draw, held at {time}. The full list is filled in tier by tier, from the 1st prize to the 9th prize, with the prize amount next to every tier.",
          {
            weekday: formatWeekday(today),
            date: formatDate(today),
            numeric: formatNumericDate(today),
            name: `${t(todayLottery.name)} ${todayCode}`.trim(),
            time: formatDrawTime(data.startMinutes),
          },
        )}
      </p>
      <p>
        {t(
          "We copy every number from the result published by the Kerala State Lotteries Department and do nothing else: no ticket sales, no betting, no payments. Hold your ticket next to the result sheet, compare the series and the digits, then confirm with the official result before you claim.",
        )}
      </p>
      <p className="legal-updated">{t("Page refreshed: {time}", { time: builtAt(new Date()) })}</p>
    </section>
  );
};

const StateGuide = ({ data }: { data: HomeData }) => {
  const { today, todayLottery, todayCode, todayDraw, lastOfTodayLottery, startMinutes, postponed, recent } = data;
  const lotteryName = t(todayLottery.name);
  const name = `${lotteryName} ${todayCode}`.trim();
  const weekday = formatWeekday(today);
  const longDate = formatDate(today);
  const numeric = formatNumericDate(today);
  const time = formatDrawTime(startMinutes);
  const tiers = todayDraw ? getPrizeTiers(todayDraw) : [];
  const reference = todayDraw ?? lastOfTodayLottery;
  const referenceTiers = reference ? getPrizeTiers(reference) : [];
  const amountOf = (key: TierKey): string =>
    formatAmount(todayDraw?.prizes?.amounts?.[key] || lastOfTodayLottery?.prizes?.amounts?.[key]) || "–";
  const firstAmount = (): string => {
    const published = formatAmount(todayDraw?.prizes?.amounts?.["1st"]);
    return !published || rupees(published) === rupees(todayLottery.jackpot) ? spellPrize(todayLottery.jackpot) : published;
  };
  const awaited = t("Read out after {time}", { time });
  const numbersOf = (key: TierKey): string => {
    const entry = tiers.find((tier) => tier.key === key);
    if (!entry) return awaited;
    return entry.tickets.length > 4 ? t("{count} numbers (full list above)", { count: entry.tickets.length }) : entry.tickets.join(", ");
  };
  const archive = recent.filter(({ draw_date }) => draw_date < today).slice(0, 6);
  const skipped = todayLottery.isBumper ? getWeeklyLotteryForDate(today) : null;

  return (
    <>
      <Part id="glance-heading" title={t("{name} result today: the prize list at a glance", { name })} className="stack">
        <p>
          {t(
            "One line per prize, in the order the department prints them. Amounts not yet published for today are taken from the last {lottery} draw, as the structure rarely changes from week to week.",
            { lottery: lotteryName },
          )}
        </p>
        {postponed && !todayDraw ? (
          <p className="empty">{describePostponed(postponed, todayLottery.name)}</p>
        ) : (
          <div className="sheet-scroll">
            <table className="sheet">
              <caption>
                {t("Kerala State lottery result {numeric}: {name}, {weekday}, {time}", { numeric, name, weekday, time })}
              </caption>
              <thead>
                <tr>
                  <th scope="col">{t("Prize")}</th>
                  <th scope="col">{t("Amount")}</th>
                  <th scope="col">{t("Winning number")}</th>
                </tr>
              </thead>
              <tbody>
                {TIERS.map(({ key, label }) => (
                  <tr key={key}>
                    <th scope="row">{t(label)}</th>
                    <td>{key === "1st" ? firstAmount() : amountOf(key)}</td>
                    <td>{key === "1st" && todayDraw && hasFirstPrize(todayDraw) ? todayDraw.first.ticket : numbersOf(key)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="legal-note">
          {t(
            "A number shown here is a copy. The result published by the Kerala State Lotteries Department and the Kerala Government Gazette is the one that decides any claim.",
          )}
        </p>
      </Part>

      <Part id="official-heading" title={t("Official Kerala State lottery result for {numeric}", { numeric })}>
        <p>
          {t(
            "The department publishes the signed result of every draw on its own website. Use it as the last step: first find your number in the list on this page, then open the official sheet for the same draw number and date.",
          )}
        </p>
        <dl className="facts">
          <div>
            <dt>{t("Where")}</dt>
            <dd>
              <a href={OFFICIAL_RESULTS_URL} target="_blank" rel="noopener noreferrer">
                {t("statelottery.kerala.gov.in, result section")}
              </a>
            </dd>
          </div>
          <div>
            <dt>{t("Which draw")}</dt>
            <dd>
              {name}, {weekday} {numeric}
            </dd>
          </div>
          <div>
            <dt>{t("When")}</dt>
            <dd>{t("Normally within about an hour of the {time} start", { time })}</dd>
          </div>
        </dl>
      </Part>

      <Part id="tiers-explained-heading" title={t("Reading the result sheet: 1st to 9th prize explained")} className="stack">
        <p>
          {t(
            "A Kerala State lottery result has two kinds of prizes. The top tiers are complete ticket numbers and are won by that ticket only. From the 4th prize down the sheet lists four-digit endings, and every ticket ending in those digits wins, whatever its series.",
          )}
        </p>
        <div className="sheet-scroll">
          <table className="sheet">
            <thead>
              <tr>
                <th scope="col">{t("Prize")}</th>
                <th scope="col">{t("Your ticket must match")}</th>
                <th scope="col">{t("Numbers drawn last time")}</th>
                <th scope="col">{t("Amount")}</th>
              </tr>
            </thead>
            <tbody>
              {TIERS.map(({ key, label, match }) => {
                const last = referenceTiers.find((tier) => tier.key === key);
                return (
                  <tr key={key}>
                    <th scope="row">{t(label)}</th>
                    <td>{t(match)}</td>
                    <td>{last ? last.tickets.length : "–"}</td>
                    <td>{key === "1st" ? t(todayLottery.jackpot) : amountOf(key)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p>
          {reference
            ? t("Counts and amounts are from {lottery} {code}. The department can revise a prize structure, so the notification for each draw has the final word.", {
                lottery: t(getDrawTitle(reference)),
                code: reference.draw_code,
              })
            : t("The department can revise a prize structure, so the notification for each draw has the final word.")}
        </p>
      </Part>

      <Part id="facts-heading" title={t("Today's draw facts: {name}", { name })}>
        <dl className="facts">
          <div>
            <dt>{t("Lottery")}</dt>
            <dd>{lotteryName}</dd>
          </div>
          {todayCode ? (
            <div>
              <dt>{t("Draw number")}</dt>
              <dd>
                {todayCode} / {todayCode.replace("-", ".")}
              </dd>
            </div>
          ) : null}
          <div>
            <dt>{t("Date")}</dt>
            <dd>
              <time dateTime={today}>
                {weekday}, {longDate} ({numeric}, {numeric.replace(/\./g, "-")})
              </time>
            </dd>
          </div>
          <div>
            <dt>{t("Start")}</dt>
            <dd>{time} IST</dd>
          </div>
          <div>
            <dt>{t("Place")}</dt>
            <dd>{t("Gorky Bhavan (Bakery Junction), Thiruvananthapuram")}</dd>
          </div>
          <div>
            <dt>{t("1st prize")}</dt>
            <dd>{spellPrize(todayLottery.jackpot)}</dd>
          </div>
          <div>
            <dt>{t("Ticket price")}</dt>
            <dd>{todayLottery.ticketPrice}</dd>
          </div>
          <div>
            <dt>{t("Run by")}</dt>
            <dd>{t("Government of Kerala, through the Kerala State Lotteries Department")}</dd>
          </div>
        </dl>
        <p>
          {t("The draw is public and officials supervise it. Anyone may attend and watch the numbers being drawn.")}
          {skipped
            ? ` ${t("Today is a bumper day, so the weekly {weekly} lottery is not drawn.", { weekly: t(skipped.name) })}`
            : ""}
        </p>
      </Part>

      <Part id="check-heading" title={t("How to check your ticket against the full list")}>
        <ol>
          <li>{t("Read the lottery name, the draw number (for example {code}) and the date printed on your ticket.", { code: todayCode || "KR-780" })}</li>
          <li>{t("Open the result sheet for that draw number. An older draw is in the result archive, listed by date.")}</li>
          <li>{t("For the 1st, 2nd, 3rd and consolation prizes, compare the series letters and all six digits.")}</li>
          <li>{t("For the 4th to 9th prizes, compare only the last four digits of your ticket.")}</li>
          <li>{t("Found a match? Check the official result, then keep the ticket flat, dry and signed on the back.")}</li>
        </ol>
        <p>
          {t("A number on the consolation list wins only if the series differs from the 1st prize ticket. No match anywhere means the ticket has not won in this draw.")}{" "}
          <Link href="/check-ticket">{t("Use the ticket check")}</Link>
        </p>
      </Part>

      <Part id="live-heading" title={t("Watching the {time} draw live", { time })}>
        <p>
          {t(
            "Kerala's draws are public, and the department has at different times arranged for them to be shown on Malayalam TV channels or streamed online. The channel can change from one season to the next, so the department's own announcements are the place to confirm it. This site does not stream or rebroadcast any draw: it publishes the written result sheet, tier by tier, as the numbers are released.",
          )}
        </p>
      </Part>

      <Part id="claim-heading" title={t("Claiming a Kerala State lottery prize")} className="stack">
        <p>
          {t(
            "These are the rules usually applied by the department. They can change, so confirm them before you hand in a ticket. The 1st prize of a draw follows the same route as any other large prize.",
          )}
        </p>
        <div className="sheet-scroll">
          <table className="sheet">
            <thead>
              <tr>
                <th scope="col">{t("Prize size")}</th>
                <th scope="col">{t("Where to claim")}</th>
                <th scope="col">{t("What to take")}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">{t("Up to ₹5,000")}</th>
                <td>{t("Any authorised lottery agent or shop in Kerala")}</td>
                <td>{t("The original winning ticket")}</td>
              </tr>
              <tr>
                <th scope="row">{t("Above ₹5,000")}</th>
                <td>{t("District Lottery Office, the Directorate in Thiruvananthapuram, or a bank")}</td>
                <td>{t("Original ticket, claim form, Aadhaar and PAN, bank account details")}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="prose">
          <li>{t("Time limit: usually 30 days from the draw date. Claims after the deadline are refused.")}</li>
          <li>{t("Deductions: income tax (TDS) and the agent's commission are taken from the prize under the current rules.")}</li>
          <li>{t("Safety: sign the back of the ticket, keep photocopies, and never give the original to someone you do not know.")}</li>
        </ul>
      </Part>

      <Part id="buy-heading" title={t("Buying a ticket: there is no online sale")}>
        <p>
          {t(
            "Kerala State lottery tickets are paper tickets sold by authorised agents and sellers inside Kerala. The department does not sell them online and neither does this website. A site, app or social media page that sells tickets, promises a \"sure\" number or asks for a fee to release a prize is not official. Keep your bank details, OTPs and photos of your ticket to yourself.",
          )}
        </p>
      </Part>

      <Part id="week-heading" title={t("Kerala State lottery weekly draw schedule")} className="sched">
        <div className="sheet-scroll">
          <table className="sheet">
            <thead>
              <tr>
                <th scope="col">{t("Day")}</th>
                <th scope="col">{t("Lottery")}</th>
                <th scope="col">{t("Code")}</th>
                <th scope="col">{t("1st prize")}</th>
                <th scope="col">{t("Ticket")}</th>
                <th scope="col">{t("Time")}</th>
              </tr>
            </thead>
            <tbody>
              {WEEKLY_LOTTERIES.map((lottery) => (
                <tr key={lottery.code} className={lottery.day === weekday && !todayLottery.isBumper ? "is-today" : undefined}>
                  <th scope="row">{t(lottery.day)}</th>
                  <td>
                    <Link href={lotteryPath(lottery.code)}>{t(lottery.name)}</Link>
                  </td>
                  <td>{lottery.code}</td>
                  <td>{t(lottery.jackpot)}</td>
                  <td>{lottery.ticketPrice}</td>
                  <td>{formatDrawTime(DRAW_START_MINUTES)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          {skipped
            ? `${t("Today the {lottery} is drawn at {time} instead of {weekly}.", { lottery: lotteryName, time, weekly: t(skipped.name) })} `
            : ""}
          <Link href="/schedule">{t("Full draw schedule with bumper dates")}</Link>
        </p>
      </Part>

      <Part id="bumper-calendar-heading" title={t("Bumper draws through the year")}>
        <p>
          {t(
            "Six bumper lotteries are held each year in addition to the weekly draws, each timed to a festival or a season. A bumper has a far larger 1st prize, a dearer ticket and its own series. Dates come from the department's notification and are sometimes moved, so check before you look for your number.",
          )}
        </p>
        <div className="sheet-scroll">
          <table className="sheet">
            <thead>
              <tr>
                <th scope="col">{t("Bumper")}</th>
                <th scope="col">{t("Usually drawn")}</th>
                <th scope="col">{t("Occasion")}</th>
                <th scope="col">{t("Latest edition")}</th>
              </tr>
            </thead>
            <tbody>
              {BUMPERS.map(({ name: bumper, months, occasion, edition }) => (
                <tr key={bumper}>
                  <th scope="row">{t(bumper)}</th>
                  <td>{t(months)}</td>
                  <td>{t(occasion)}</td>
                  <td>{t(edition)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="legal-note">
          {t("Prizes, prices, series and dates change with each edition. The department's notification for your bumper is the reference.")}{" "}
          <Link href="/bumper">{t("Bumper dates and results")}</Link>
        </p>
      </Part>

      <Part id="history-heading" title={t("How the Kerala State Lotteries Department began")}>
        <p>
          {t(
            "Kerala set up its lotteries department on 1 September 1967, the first lottery run by a state government anywhere in India. The proposal came from P. K. Kunju Sahib, Finance Minister in the E. M. S. Namboodiripad government, who wanted income for the state that did not come from taxes and steady work for small sellers. Tickets first went on sale on 1 November 1967, Kerala Piravi day, priced at ₹1 with a ₹50,000 first prize. The first director was P. K. Seydu Mohammed.",
          )}
        </p>
        <dl className="facts">
          <div>
            <dt>{t("Founded")}</dt>
            <dd>{t("1 September 1967 (first sale 1 November 1967)")}</dd>
          </div>
          <div>
            <dt>{t("Proposed by")}</dt>
            <dd>{t("P. K. Kunju Sahib, Finance Minister")}</dd>
          </div>
          <div>
            <dt>{t("Head office")}</dt>
            <dd>{t("Thiruvananthapuram (Directorate of State Lotteries)")}</dd>
          </div>
          <div>
            <dt>{t("Department")}</dt>
            <dd>{t("Taxes Department, Government of Kerala (earlier Finance)")}</dd>
          </div>
          <div>
            <dt>{t("Rules")}</dt>
            <dd>{t("Kerala Paper Lotteries (Regulation) Rules, 2005")}</dd>
          </div>
          <div>
            <dt>{t("Welfare")}</dt>
            <dd>{t("Karunya and Karunya Plus proceeds fund the Karunya Benevolent Fund for patients who need costly treatment such as dialysis and cancer care")}</dd>
          </div>
        </dl>
      </Part>

      <Part id="draw-method-heading" title={t("Who draws the numbers, and how")}>
        <p>
          {t(
            "Each draw is held in public under the supervision of officials, and the result is later printed in the Kerala Government Gazette. The money raised goes to the state's welfare schemes. Every weekly and bumper draw of the department appears on this site.",
          )}
        </p>
        <p>
          {t(
            "Numbers come from a random draw. No pattern, app, \"lucky\" number or forecast changes the odds of any ticket. Treat a ticket as entertainment, spend only what you can afford, and remember that tickets are for adults.",
          )}
        </p>
      </Part>

      <Part id="about-site-heading" title={t("About keralastatelotteryresult.net")}>
        <p>
          {t(
            "Kerala State Lottery Result is a privately run reference for people who hold a Kerala State lottery ticket. After each draw we copy the full prize list from the department's result, lay it out as a ruled sheet with the amount beside each tier, and keep every earlier draw in the archive. If you spot an error, tell us through the",
          )}{" "}
          <Link href="/contact">{t("contact page")}</Link> {t("and we will check and correct it.")}
        </p>
      </Part>

      {archive.length > 0 ? (
        <Part id="archive-heading" title={t("Earlier Kerala State lottery results")}>
          <p>{t("The last six result sheets, by date. Each opens the complete prize list of that draw.")}</p>
          <ul>
            {archive.map((draw) => (
              <li key={`${draw.lottery_code}-${draw.draw_date}`}>
                <Link href={lotteryPath(draw.lottery_code, draw.draw_date)}>
                  {t("{lottery} {code} result, {weekday} {numeric}", {
                    lottery: t(getDrawTitle(draw)),
                    code: draw.draw_code,
                    weekday: formatWeekday(draw.draw_date),
                    numeric: formatNumericDate(draw.draw_date),
                  })}
                </Link>
              </li>
            ))}
          </ul>
          <p>
            <Link href="/results">{t("Open the result archive")}</Link>
          </p>
        </Part>
      ) : null}
    </>
  );
};

/** Closing disclaimer. */
export const StateDisclaimer = () => (
  <Part id="disclaimer-heading" title={t("Disclaimer")}>
    <p className="legal-note">
      {t(
        "keralastatelotteryresult.net is an independent information website. It is not run by, endorsed by or connected with the Government of Kerala or the Kerala State Lotteries Department. We do not sell tickets, take payments or run any lottery or game. Where this site says jackpot, it means only the 1st prize of a Kerala State lottery draw. Results are reproduced for information and, although we take care, mistakes are possible: confirm every number with the Kerala Government Gazette or the department before claiming. Lotteries are for adults only and may be restricted where you live; follow your local law and keep your spending within what you can afford.",
      )}
    </p>
  </Part>
);

export default StateGuide;
