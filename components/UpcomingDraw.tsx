import Countdown from "./Countdown";
import Faq from "./Faq";
import Link from "./Link";
import ResultList from "./ResultList";
import { hasFirstPrize, type Draw } from "@/lib/draws";
import { formatDate, formatWeekday } from "@/lib/i18n/format";
import { t, tCount } from "@/lib/i18n/t";
import { getPrizeTiers } from "@/lib/prizes";
import type { DatedDraw } from "@/lib/schedule";
import { fillTemplate, lotteryPath, site } from "@/lib/site";
import { titleCase } from "@/lib/text";
import { formatDrawTime } from "@/lib/time";
import type { FaqItem } from "@/sites/config";

export interface UpcomingDrawInfo extends DatedDraw {
  /** Draw number this draw is expected to carry ("KN-554"), or "" when it cannot be worked out. */
  expectedCode: string;
}

/**
 * Values for the {placeholders} in upcoming-draw wording. `lottery` and `jackpot` are English
 * text (t() fills their placeholders).
 */
export const upcomingValues = ({ lottery, date, startMinutes, expectedCode }: UpcomingDrawInfo): Record<string, string> => ({
  lottery: lottery.name,
  code: expectedCode,
  date: formatDate(date),
  weekday: formatWeekday(date),
  time: formatDrawTime(startMinutes),
  jackpot: lottery.jackpot,
  price: lottery.ticketPrice,
});

/** How long after the start the complete result is normally out. */
const RESULT_MINUTES = 90;

/** Questions people search for before a draw, answered from this draw's own details. */
export const buildUpcomingFaq = (info: UpcomingDrawInfo, previous: Draw | null): FaqItem[] => {
  const values = { ...upcomingValues(info), end: formatDrawTime(info.startMinutes + RESULT_MINUTES) };
  const place = titleCase(previous?.first.location);
  return [
    {
      q: t("When is the {lottery} {code} draw?", values),
      a: t(
        "{lottery} {code} will be drawn at {time} IST on {weekday}, {date}, at Gorky Bhavan near Bakery Junction, Thiruvananthapuram.",
        values,
      ),
    },
    {
      q: t("How much is the {lottery} {code} 1st prize?", values),
      a: t("{lottery} has a 1st prize of {jackpot}, and a ticket costs {price}.", values),
    },
    {
      q: t("At what time is the {lottery} result sheet published?", values),
      a: t(
        "The 1st prize normally comes within minutes of the {time} start, and the complete {lottery} prize list is usually out by around {end}.",
        values,
      ),
    },
    {
      q: t("Where do I check the {lottery} {code} result sheet?", values),
      a: t(
        "Right here. Winning numbers are added to this page during the draw, and you can enter your ticket number in the checker to compare it. Before claiming, confirm any prize with the Kerala Government Gazette result.",
      ),
    },
    ...(previous && hasFirstPrize(previous)
      ? [
          {
            q: t("What was the last {lottery} result?", values),
            a: t(
              place
                ? "The previous draw, {prevCode}, was on {prevDate}. Ticket {ticket}, sold in {place}, won the 1st prize."
                : "The previous draw, {prevCode}, was on {prevDate}. Ticket {ticket} won the 1st prize.",
              { prevCode: previous.draw_code, prevDate: formatDate(previous.draw_date), ticket: previous.first.ticket, place },
            ),
          },
        ]
      : []),
  ];
};

/**
 * The page of a draw that has not happened yet: countdown, draw facts, prize structure from the
 * last draw, the previous result and the questions people ask beforehand. The same URL shows the
 * result once the draw starts.
 */
const UpcomingDraw = ({
  info,
  previous,
  history,
  started = false,
}: {
  info: UpcomingDrawInfo;
  previous: Draw | null;
  history: Draw[];
  /** The start time has passed but no number is published yet. */
  started?: boolean;
}) => {
  const { lottery, date, startMinutes, isBumper } = info;
  const values = upcomingValues(info);
  const tiers = previous ? getPrizeTiers(previous) : [];

  return (
    <>
      <section className="upcoming panel" aria-labelledby="countdown-heading">
        <h2 id="countdown-heading">
          {started ? t("{lottery} {code} draw is under way", values) : t("{lottery} {code} draw starts in", values)}
        </h2>
        <Countdown date={date} startMinutes={startMinutes} />
        <p>
          {started
            ? t(
                "The draw began at {time}. The result sheet fills in from the 1st prize down as the numbers are read out, and this page refreshes on its own.",
                values,
              )
            : fillTemplate(site.seo.upcomingLead, values)}
        </p>
      </section>

      <dl className="facts">
        <div>
          <dt>{t("Draw date")}</dt>
          <dd>
            <time dateTime={date}>
              {values.weekday}, {values.date}
            </time>
          </dd>
        </div>
        <div>
          <dt>{t("Draw time")}</dt>
          <dd>{values.time} IST</dd>
        </div>
        {values.code ? (
          <div>
            <dt>{t("Expected draw number")}</dt>
            <dd>{values.code}</dd>
          </div>
        ) : null}
        <div>
          <dt>{t("First prize")}</dt>
          <dd>{t(lottery.jackpot)}</dd>
        </div>
        <div>
          <dt>{t("Ticket price")}</dt>
          <dd>{lottery.ticketPrice}</dd>
        </div>
        <div>
          <dt>{t("Venue")}</dt>
          <dd>{t("Gorky Bhavan, Thiruvananthapuram")}</dd>
        </div>
      </dl>

      {previous && tiers.length > 0 ? (
        <section aria-labelledby="structure-heading">
          <h2 id="structure-heading">{t("{lottery} prize structure", values)}</h2>
          <p className="lead">
            {t("Prize amounts as in the previous {lottery} draw, {prevCode}.", { lottery: lottery.name, prevCode: previous.draw_code })}
            {isBumper
              ? ` ${t("These can change for a new bumper, so read the back of your ticket.")}`
              : ""}
          </p>
          <div className="sheet-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">{t("Prize")}</th>
                  <th scope="col">{t("Amount")}</th>
                  <th scope="col">{t("Drawn last time")}</th>
                </tr>
              </thead>
              <tbody>
                {tiers.map(({ key, label, amount, tickets }) => (
                  <tr key={key}>
                    <th scope="row">{t(label)}</th>
                    <td>{amount || "–"}</td>
                    <td>
                      {/[A-Z]/i.test(tickets[0] ?? "")
                        ? tCount(tickets.length, "{count} ticket", "{count} tickets")
                        : tCount(tickets.length, "{count} number", "{count} numbers")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {previous && hasFirstPrize(previous) ? (
        <section className="prose" aria-labelledby="last-heading">
          <h2 id="last-heading">{t("Last {lottery} result", values)}</h2>
          <p>
            {t("{lottery} {prevCode} was drawn on {prevWeekday}, {prevDate}, and ticket {ticket} won the 1st prize.", {
              lottery: lottery.name,
              prevCode: previous.draw_code,
              prevWeekday: formatWeekday(previous.draw_date),
              prevDate: formatDate(previous.draw_date),
              ticket: previous.first.ticket,
            })}
            {previous.first.location ? ` ${t("Ticket sold at {place}", { place: titleCase(previous.first.location) })}.` : ""}
          </p>
          <p>
            <Link href={lotteryPath(lottery.code, previous.draw_date)}>
              {t("Open the full {lottery} {prevCode} result sheet", { lottery: lottery.name, prevCode: previous.draw_code })}
            </Link>
          </p>
        </section>
      ) : null}

      {history.length > 0 ? (
        <section aria-labelledby="recent-heading">
          <h2 id="recent-heading">{t("Recent {lottery} first prize numbers", values)}</h2>
          <ResultList draws={history.slice(0, 6)} />
        </section>
      ) : null}

      <section className="prose" aria-labelledby="how-heading">
        <h2 id="how-heading">{t("Checking the {lottery} {code} result sheet", values)}</h2>
        <p>
          {t(
            "Have your ticket with you before {time} on {date}. The 1st prize number is announced first and shows at the top of this page. Next come the consolation, 2nd and 3rd prizes, and the four-digit lower prizes are added during the following hour.",
            values,
          )}
        </p>
        <p>
          {t(
            "To win a top prize, the series letters and all six digits have to match. The lower prizes depend only on the last four digits, in any series. Once the result sheet is out, you can also enter your number in the ticket checker below.",
          )}
        </p>
      </section>

      <Faq heading={t("{lottery} {code} questions", values)} items={buildUpcomingFaq(info, previous)} />
    </>
  );
};

export default UpcomingDraw;
