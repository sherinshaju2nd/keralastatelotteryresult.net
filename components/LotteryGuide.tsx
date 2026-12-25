import Faq from "@/components/Faq";
import Link from "@/components/Link";

import { hasFirstPrize, type Draw } from "@/lib/draws";
import { formatDate, formatWeekday } from "@/lib/i18n/format";
import { t, tCount } from "@/lib/i18n/t";
import { WEEKDAYS, type Lottery } from "@/lib/lotteries";
import { getPrizeTiers, type PrizeTier } from "@/lib/prizes";
import { lotteryPath } from "@/lib/site";
import { screenTab } from "@/lib/screenTabs";
import { titleCase } from "@/lib/text";
import { DRAW_TIME_LABEL, addDays } from "@/lib/time";
import type { FaqItem } from "@/sites/config";

export interface GuideProps {
  lottery: Lottery;
  /** The newest draw with its prize lists, if any has been published. */
  latest: Draw | null;
  /** Older draws, newest first. */
  earlier: Draw[];
  /** Date of the next draw, when it is known. */
  nextDate: string | null;
  /** Draw number the next draw should carry ("" when unknown). */
  nextCode: string;
}

/** The next date on which a weekly lottery is drawn. Today counts until its result is in. */
export const nextWeeklyDate = (today: string, day: string, drawnAlready: boolean): string | null => {
  const dates = Array.from({ length: 8 }, (_, offset) => addDays(today, offset));
  return dates.find((date, offset) => WEEKDAYS[new Date(`${date}T00:00:00Z`).getUTCDay()] === day && !(offset === 0 && drawnAlready)) ?? null;
};

/** "Saturday, 26 December 2026". */
const longDate = (date: string): string => `${formatWeekday(date)}, ${formatDate(date)}`;

/** Tabs of a lottery's screen on phones. */
export const GUIDE_TABS = [
  screenTab("latest", t("Latest")),
  screenTab("check", t("Check ticket"), ["check-heading"]),
  screenTab("chart", t("Chart"), ["history-heading"]),
  screenTab("about", t("About"), ["structure-heading", "particulars-heading", "sheet-heading", "faq-heading"]),
];

export const buildLotteryFaq = ({ lottery, nextDate, nextCode }: GuideProps): FaqItem[] => {
  const name = lottery.name;
  return [
    {
      q: t("On which day is the {name} lottery drawn?", { name }),
      a: lottery.isBumper
        ? t("{name} is drawn once a year, normally in {season}, and the department announces the exact date in its official notification.", { name, season: lottery.day })
        : t("{name} is drawn every {day} at {time} in Thiruvananthapuram. When a bumper lottery is scheduled for the same day, the bumper is drawn at 2:00 PM and the weekly draw is not conducted.", { name, day: lottery.day, time: DRAW_TIME_LABEL }),
    },
    {
      q: t("What is the 1st prize of {name}?", { name }),
      a: t("The 1st prize of {name} is {amount}, and a single ticket wins it in every draw.", { name, amount: lottery.jackpot }),
    },
    {
      q: t("How much does one {name} ticket cost?", { name }),
      a: t("A single {name} ticket costs {price}, and tickets are sold only on paper through authorised agents and shops inside Kerala.", { name, price: lottery.ticketPrice }),
    },
    {
      q: t("Where is the full {name} prize list?", { name }),
      a: t("The complete prize list is published on this page: the result sheet at the top shows every prize of the latest draw, from the 1st prize down to the lowest one, and the chart links to the sheets of earlier draws."),
    },
    {
      q: t("When is the next {name} draw?", { name }),
      a: nextDate
        ? t("The next {name} draw is expected on {date}{code}.", { name, date: longDate(nextDate), code: nextCode ? t(", and it should carry draw number {code}", { code: nextCode }) : "" })
        : t("The date of the next draw has not been announced yet, and it will appear here once the department confirms it."),
    },
    {
      q: t("Is this the official {name} result?", { name }),
      a: t("No. This is an independent website and not a government service. The official result is issued by the Directorate of Kerala State Lotteries and printed in the Kerala Government Gazette, so always confirm your ticket there before claiming."),
    },
  ];
};

/** What each line of the prize list asks of a ticket. */
const tierRule = ({ key }: PrizeTier): string =>
  key === "consolation"
    ? "Same six digits as the 1st prize, in a different series"
    : ["1st", "2nd", "3rd"].includes(key)
      ? "Series letters and all six digits"
      : "Last four digits, in any series";

/**
 * State site: the lottery as a page of a register. The result chart is a real table, the prize
 * structure is read from the latest draw, and the draw's particulars are set out as a list.
 */
const LotteryGuide = (props: GuideProps) => {
  const { lottery, latest, earlier, nextDate, nextCode } = props;
  const name = lottery.name;
  const tiers = latest ? getPrizeTiers(latest) : [];
  return (
    <>
      <section className="stack" aria-labelledby="history-heading">
        <h2 id="history-heading">{t("{name} result chart", { name })}</h2>
        <p>
          {t(
            "This chart records every {name} draw published on this website, starting with the most recent one. Each row carries the draw date, the official draw number, the ticket that won the 1st prize and the place where that ticket was sold. Select any date to open the complete prize list for that draw, including the consolation numbers and the lower prizes.",
            { name },
          )}
        </p>
        {earlier.length === 0 ? (
          <p className="empty">{t("No earlier draws to show yet.")}</p>
        ) : (
          <div className="sheet-scroll">
            <table className="sheet">
              <caption className="visually-hidden">{t("{name} draws and 1st prize tickets", { name })}</caption>
              <thead>
                <tr>
                  <th scope="col">{t("Date")}</th>
                  <th scope="col">{t("Draw no.")}</th>
                  <th scope="col">{t("1st prize ticket")}</th>
                  <th scope="col">{t("Sold at")}</th>
                </tr>
              </thead>
              <tbody>
                {earlier.map((draw) => (
                  <tr key={draw.draw_date}>
                    <th scope="row">
                      <Link href={lotteryPath(draw.lottery_code, draw.draw_date)}>
                        <time dateTime={draw.draw_date}>{formatDate(draw.draw_date)}</time>
                      </Link>
                    </th>
                    <td>{draw.draw_code}</td>
                    <td>{hasFirstPrize(draw) ? draw.first.ticket : "–"}</td>
                    <td>{titleCase(draw.first.location) || "–"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {latest && tiers.length > 0 ? (
        <section className="stack" aria-labelledby="structure-heading">
          <h2 id="structure-heading">{t("{name} {code} prize structure", { name, code: latest.draw_code })}</h2>
          <p>
            {t(
              "The table below shows how the prize money of draw {code} was divided between the winners. Each of the top prizes is awarded to a single ticket, so the series letters and all six digits have to match. From the 4th prize downwards the result sheet prints four digits only, and every ticket of that draw ending in those digits receives the amount shown.",
              { code: latest.draw_code },
            )}
          </p>
          <div className="sheet-scroll">
            <table className="sheet">
              <thead>
                <tr>
                  <th scope="col">{t("Prize")}</th>
                  <th scope="col">{t("Amount")}</th>
                  <th scope="col">{t("Numbers drawn")}</th>
                  <th scope="col">{t("What must match")}</th>
                </tr>
              </thead>
              <tbody>
                {tiers.map((tier) => (
                  <tr key={tier.key}>
                    <th scope="row">{t(tier.label)}</th>
                    <td className="sheet-amount">{tier.amount || "–"}</td>
                    <td>{tier.tickets.length}</td>
                    <td>{t(tierRule(tier))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="legal-note">
            {t("The amounts are copied from the result sheet of this particular draw, and the department may revise them for a later draw.")}
          </p>
        </section>
      ) : null}

      <section className="prose" aria-labelledby="particulars-heading">
        <h2 id="particulars-heading">{t("{name} draw particulars", { name })}</h2>
        <dl className="facts">
          <div>
            <dt>{t("Held")}</dt>
            <dd>{lottery.isBumper ? t("Once a year, as a rule in {season}", { season: lottery.day }) : t("Each {day}, {time}", { day: lottery.day, time: DRAW_TIME_LABEL })}</dd>
          </div>
          <div>
            <dt>{t("Place")}</dt>
            <dd>{t("Gorky Bhavan, Thiruvananthapuram")}</dd>
          </div>
          <div>
            <dt>{t("Draw numbers start with")}</dt>
            <dd>{latest?.draw_code.split("-")[0] ?? lottery.code}</dd>
          </div>
          {latest ? (
            <div>
              <dt>{t("Latest draw")}</dt>
              <dd>
                {latest.draw_code}, <time dateTime={latest.draw_date}>{formatDate(latest.draw_date)}</time>
              </dd>
            </div>
          ) : null}
          {nextDate ? (
            <div>
              <dt>{t("Next draw")}</dt>
              <dd>
                {nextCode ? `${nextCode}, ` : ""}
                <time dateTime={nextDate}>{longDate(nextDate)}</time>
              </dd>
            </div>
          ) : null}
        </dl>
      </section>

      <section className="prose" aria-labelledby="sheet-heading">
        <h2 id="sheet-heading">{t("How the {name} result sheet is made", { name })}</h2>
        <p>
          {t("The draw is conducted in public at Gorky Bhavan, with a panel of judges present in the hall. The numbers are drawn one prize at a time, and the 1st prize is normally announced before the others.")}
        </p>
        <p>
          {t(
            "While the draw is running, we add each number to the sheet on this website shortly after it is announced. Once the draw has finished, the department publishes its own official result, and we compare our sheet with it line by line and correct any mistake we find.",
          )}
        </p>
        <p>
          {t(
            "The final authority is always the Kerala Government Gazette. If a number on this page differs from the Gazette, the Gazette is correct, so please compare your ticket with it before you submit a claim.",
          )}
        </p>
        <p>
          {t(
            "Keep the original ticket safe until the claim is settled, because a prize is paid only against the ticket itself. A photocopy, a photograph or a message from a seller is never accepted in its place.",
          )}
        </p>
      </section>

      <Faq heading={t("{name} lottery: short answers", { name })} items={buildLotteryFaq(props)} />
    </>
  );
};

export default LotteryGuide;
