import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import ScreenTabs from "@/components/ScreenTabs";
import Link from "@/components/Link";
import Countdown from "@/components/Countdown";
import ResultList from "@/components/ResultList";
import { getBumperSummaries, hasFirstPrize } from "@/lib/draws";
import { formatDate, formatWeekday } from "@/lib/i18n/format";
import { initLocale } from "@/lib/i18n/locale";
import { t } from "@/lib/i18n/t";
import { BUMPER_LOTTERIES } from "@/lib/lotteries";
import { getDayDraw, getUpcomingBumpers, type DatedDraw } from "@/lib/schedule";
import { fillTemplate, lotteryPath, pageMetadata, site, webPageSchema } from "@/lib/site";
import { BUMPER_START_MINUTES, formatDrawTime, getISTDate } from "@/lib/time";
import type { FaqItem } from "@/sites/config";
import { screenTab } from "@/lib/screenTabs";

export const revalidate = 86400;

const PATH = "/bumper";

interface PageProps {
  params: Promise<{ lang: string }>;
}

/** The year in the title follows the next announced bumper (a February draw is next year's). */
const titles = (nextDate?: string) => {
  const values = { year: (nextDate ?? getISTDate()).slice(0, 4) };
  return {
    title: fillTemplate(site.seo.bumperTitle, values),
    description: fillTemplate(site.seo.bumperDescription, values),
  };
};

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  await initLocale(params);
  const [next] = await getUpcomingBumpers(getISTDate());
  return pageMetadata({ ...titles(next?.date), path: PATH, absoluteTitle: true });
};

/** Tabs of this screen on phones. The first one holds every section the others do not name. */
const TABS = [
  screenTab("dates", t("Dates")),
  screenTab("results", t("Results"), ["results-heading"]),
  screenTab("questions", t("Questions"), ["faq-heading"]),
];

const BumperPage = async ({ params }: PageProps) => {
  await initLocale(params);
  const today = getISTDate();
  const [later, results, todayDraw] = await Promise.all([getUpcomingBumpers(today), getBumperSummaries(), getDayDraw(today)]);
  // On a bumper's draw day that bumper stays the featured one all day (countdown, then live).
  const upcoming: DatedDraw[] = todayDraw.isBumper ? [{ date: today, ...todayDraw }, ...later] : later;
  const next = upcoming[0] ?? null;
  const { title, description } = titles(next?.date);
  const biggest = BUMPER_LOTTERIES.find(({ code }) => code === "TH") ?? BUMPER_LOTTERIES[0];
  const startTime = formatDrawTime(BUMPER_START_MINUTES);

  const faq: FaqItem[] = [
    {
      q: t("When is the next Kerala State bumper draw?"),
      a: next
        ? t(
            "The {lottery} is next, on {date} at {time}. Its 1st prize is {jackpot} and a ticket costs {price}.",
            {
              lottery: next.lottery.name,
              date: formatDate(next.date),
              time: formatDrawTime(next.startMinutes),
              jackpot: next.lottery.jackpot,
              price: next.lottery.ticketPrice,
            },
          )
        : t("No date has been notified yet. It appears on this page as soon as the department announces it."),
    },
    {
      q: t("How many Kerala State bumper lotteries are there each year?"),
      a: t("Six in all: {list}.", { list: BUMPER_LOTTERIES.map(({ name }) => t(name)).join(", ") }),
    },
    {
      q: t("What does a bumper ticket cost?"),
      a: t("{list}. Each new edition can carry a new price.", {
        list: BUMPER_LOTTERIES.map(({ name, ticketPrice }) => `${t(name)} ${ticketPrice}`).join(", "),
      }),
    },
    {
      q: t("Which bumper pays the largest 1st prize?"),
      a: t("The {lottery}: {jackpot} for the 1st prize.", { lottery: biggest.name, jackpot: biggest.jackpot }),
    },
    {
      q: t("At what time is a bumper result declared?"),
      a: t(
        "Bumper draws begin at {time} IST at Gorky Bhavan, Thiruvananthapuram, an hour before the usual weekly time. The weekly lottery of that day is not drawn.",
        { time: startTime },
      ),
    },
  ];

  return (
    <ScreenTabs label={t("Parts of this page")} tabs={TABS}>
    <div className="wrap stack">
      <Breadcrumbs items={[{ label: t("Bumper lotteries"), path: PATH }]} />
      <header className="page-head">
        <h1>{title.split(/ – |: /)[0]}</h1>
        <p className="lead">
          {t(
            "Six Kerala State bumper draws are held each year. Below: the next one with its countdown, then every bumper with its 1st prize, ticket price, announced date and latest winning ticket.",
          )}
        </p>
      </header>

      {next ? (
        <section className="bumper-notice" aria-labelledby="notice-title">
          <div className="bn-frame">
            <p className="bn-kicker">
              <span>{t("Notice")}</span> {t(next.date === today ? "Bumper draw today" : "Next bumper draw")}
            </p>
            <h2 id="notice-title">{t(next.lottery.name)}</h2>
            <div className="bn-body">
              <table className="bn-table">
                <tbody>
                  <tr>
                    <th scope="row">{t("1st prize")}</th>
                    <td className="bn-prize">{t(next.lottery.jackpot)}</td>
                  </tr>
                  <tr>
                    <th scope="row">{t("Draw date")}</th>
                    <td>
                      <time dateTime={next.date}>
                        {formatWeekday(next.date)}, {formatDate(next.date)}
                      </time>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">{t("Draw time")}</th>
                    <td>{formatDrawTime(next.startMinutes)} IST</td>
                  </tr>
                  <tr>
                    <th scope="row">{t("Ticket price")}</th>
                    <td>{next.lottery.ticketPrice}</td>
                  </tr>
                  <tr>
                    <th scope="row">{t("Venue")}</th>
                    <td>{t("Gorky Bhavan, Thiruvananthapuram")}</td>
                  </tr>
                </tbody>
              </table>
              <div className="bn-clock">
                <p className="bn-clock-label">{t("Time to the draw")}</p>
                <Countdown date={next.date} startMinutes={next.startMinutes} />
                <Link className="bn-cta" href={lotteryPath(next.lottery.code, next.date)}>
                  {t("{lottery} result sheet", { lottery: next.lottery.name })}
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <p className="empty">{t("The Kerala State Lotteries Department has not yet notified the next bumper draw date. It will be listed here once the notification is issued.")}</p>
      )}

      <section aria-labelledby="list-heading">
        <h2 id="list-heading">{t("Kerala State bumper lotteries: dates and ticket prices")}</h2>
        <ol className="bumper-register">
          {BUMPER_LOTTERIES.map(({ code, name, day, jackpot, ticketPrice }, index) => {
            const announced = upcoming.find(({ lottery }) => lottery.code === code);
            const last = results.find((draw) => draw.lottery_code === code && hasFirstPrize(draw));
            const isNext = next?.lottery.code === code;
            return (
              <li key={code} className={isNext ? "br-entry is-next" : "br-entry"}>
                <p className="br-no">
                  {t("No. {n}", { n: index + 1 })}
                  {isNext ? <span className="br-flag">{t("Next draw")}</span> : null}
                </p>
                <h3>
                  <Link href={lotteryPath(code)}>{t(name)}</Link>
                </h3>
                <p className="br-prize">{t(jackpot)}</p>
                <dl className="br-rows">
                  <div>
                    <dt>{t("Usually drawn")}</dt>
                    <dd>{t(day)}</dd>
                  </div>
                  <div>
                    <dt>{t("Ticket")}</dt>
                    <dd>{ticketPrice}</dd>
                  </div>
                  <div>
                    <dt>{t("Announced date")}</dt>
                    <dd>
                      {announced ? (
                        <Link href={lotteryPath(code, announced.date)}>{formatDate(announced.date)}</Link>
                      ) : (
                        t("Awaiting notification")
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt>{t("Latest 1st prize")}</dt>
                    <dd>
                      {last ? (
                        <Link href={lotteryPath(code, last.draw_date)}>
                          {last.first.ticket} ({last.draw_code})
                        </Link>
                      ) : (
                        "–"
                      )}
                    </dd>
                  </div>
                </dl>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="results-heading">
        <h2 id="results-heading">{t("Kerala State bumper result chart")}</h2>
        <ResultList draws={results} emptyText={t("No bumper result sheet has been added here yet.")} />
      </section>

      <Faq heading={t("Kerala State bumper lotteries: questions")} items={faq} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            webPageSchema({ path: PATH, title, description, date: today })["@graph"][0],
            {
              "@type": "FAQPage",
              mainEntity: faq.map(({ q, a }) => ({
                "@type": "Question",
                name: q,
                acceptedAnswer: { "@type": "Answer", text: a },
              })),
            },
          ],
        }}
      />
    </div>
    </ScreenTabs>
  );
};

export default BumperPage;
