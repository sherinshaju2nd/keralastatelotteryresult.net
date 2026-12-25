import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import ScreenTabs from "@/components/ScreenTabs";
import Link from "@/components/Link";
import { formatDate, formatWeekday } from "@/lib/i18n/format";
import { initLocale } from "@/lib/i18n/locale";
import { t } from "@/lib/i18n/t";
import { WEEKLY_LOTTERIES, getWeeklyLotteryForDate } from "@/lib/lotteries";
import { getPreDraws, type DatedDraw } from "@/lib/schedule";
import { lotteryPath, pageMetadata, site, webPageSchema } from "@/lib/site";
import { DRAW_START_MINUTES, formatDrawTime, getISTDate } from "@/lib/time";
import type { FaqItem } from "@/sites/config";
import { CACHE_FLOOR, setCacheFloor } from "@/lib/cacheScope";
import { screenTab } from "@/lib/screenTabs";

const PATH = "/lotteries";

const titles = () => ({
  title: t("Kerala State Weekly Lotteries: Days, Prizes and Result Sheets"),
  description: t(
    "All seven Kerala State weekly lotteries with draw day, 1st prize and ticket price, each linked to its full result sheet. Today's and tomorrow's draws are marked.",
  ),
});

/** "Karunya is drawn today, Saturday 19 December 2026, at 3:00 PM." or the bumper drawn in its place. */
const describeDay = ({ lottery, date, startMinutes, isBumper }: DatedDraw, when: string): string =>
  t(
    isBumper
      ? "On {weekday}, {date} the {lottery} is drawn at {time} instead of the weekly lottery, with a 1st prize of {jackpot}."
      : "On {weekday}, {date} it is {lottery}, drawn at {time}: 1st prize {jackpot}, ticket {price}. Its full prize list appears here as the draw runs.",
    {
      when,
      weekday: formatWeekday(date),
      date: formatDate(date),
      lottery: lottery.name,
      time: formatDrawTime(startMinutes),
      jackpot: lottery.jackpot,
      price: lottery.ticketPrice,
    },
  );

/**
 * Questions people ask about the weekly lotteries, answered from the catalog and today's schedule.
 * "Jackpot" only ever means a draw's first prize here, never the name of a lottery.
 */
const buildFaq = (days: DatedDraw[], today: string): FaqItem[] => {
  const todayDraw = days.find(({ date }) => date === today);
  const tomorrowDraw = days.find(({ date }) => date > today);
  const time = formatDrawTime(DRAW_START_MINUTES);
  return [
    ...(todayDraw ? [{ q: t("Which Kerala State lottery is on today?"), a: describeDay(todayDraw, t("Today")) }] : []),
    ...(tomorrowDraw ? [{ q: t("Which Kerala State lottery is on tomorrow?"), a: describeDay(tomorrowDraw, t("Tomorrow")) }] : []),
    {
      q: t("How many Kerala State weekly lotteries are there?"),
      a: t("Seven, one a day: {list}.", {
        list: WEEKLY_LOTTERIES.map(({ name, day, code }) => `${t(day)} ${t(name)} (${code})`).join(", "),
      }),
    },
    {
      q: t("At what time is the weekly result announced?"),
      a: t(
        "Each weekly draw begins at {time} IST at Gorky Bhavan, Thiruvananthapuram. The 1st prize is read out first and the full list, down to the 9th prize, is usually complete within the hour.",
        { time },
      ),
    },
    {
      q: t("What is the 1st prize of a weekly lottery?"),
      a: t(
        "₹1 crore for each of the seven. Below it come the consolation prize (same six digits, other series), the 2nd and 3rd prizes, and then six tiers of four-digit endings that pay out in every series.",
      ),
    },
    {
      q: t("How much does a weekly lottery ticket cost?"),
      a: t("{price}, the same for all seven. The Kerala State Lotteries Department sets the price and may revise it.", {
        price: WEEKLY_LOTTERIES[0]?.ticketPrice ?? "₹50",
      }),
    },
    {
      q: t("Are weekly lottery tickets sold online?"),
      a: t(
        "No. They are paper tickets sold by authorised agents and sellers in Kerala. Neither the department nor this website sells tickets online.",
      ),
    },
    {
      q: t("What is the deadline to claim a weekly prize?"),
      a: t("Normally 30 days from the draw date. Prizes up to ₹5,000 are paid by agents; larger ones go through the District Lottery Office, the Directorate or a bank."),
    },
  ];
};

export const revalidate = 86400;

interface PageProps {
  params: Promise<{ lang: string }>;
}

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  setCacheFloor(CACHE_FLOOR.listing);
  await initLocale(params);
  return pageMetadata({ ...titles(), path: PATH });
};

/** A weekly lottery drawn today or tomorrow: when, and which page has its countdown. */
interface DrawMark {
  label: string;
  date: string;
  startMinutes: number;
}

/** Tabs of this screen on phones. The first one holds every section the others do not name. */
const TABS = [
  screenTab("weekly", t("Weekly lotteries")),
  screenTab("questions", t("Questions"), ["faq-heading"]),
];

/**
 * The seven weekly lotteries only (bumpers have their own page, /bumper). The lotteries drawn
 * today and tomorrow are highlighted and link straight to that draw's page.
 */
const LotteriesPage = async ({ params }: PageProps) => {
  setCacheFloor(CACHE_FLOOR.listing);
  await initLocale(params);
  const today = getISTDate();
  // On a bumper day the weekly lottery is not drawn, so it is not marked.
  const days = await getPreDraws(today);
  const faq = buildFaq(days, today);
  const marks: Record<string, DrawMark> = Object.fromEntries(
    days
      .filter(({ isBumper }) => !isBumper)
      .map(({ lottery, date, startMinutes }) => [
        lottery.code,
        { label: date === today ? "Drawn today" : "Drawn tomorrow", date, startMinutes },
      ]),
  );
  return (
    <ScreenTabs label={t("Parts of this page")} tabs={TABS}>
    <div className="wrap stack">
      <Breadcrumbs items={[{ label: t(site.nav.lotteries), path: PATH }]} />
      <header className="page-head">
        <h1>{t("Kerala State weekly lotteries")}</h1>
        <p className="lead">
          {t("One lottery for each day of the week, all drawn at 3 PM. Pick one for its latest full prize list and its earlier result sheets. The six bumper draws have a")}{" "}
          <Link href="/bumper">{t("page of their own")}</Link>.
        </p>
      </header>
      {days
        .filter(({ isBumper }) => isBumper)
        .map(({ lottery, date, startMinutes }) => (
          <p key={date} className="alert">
            {t("Bumper day {when} ({date}): {weekly} is not drawn; the {lottery} takes its place at {time}.", {
              when: date === today ? t("today") : t("tomorrow"),
              date: formatDate(date),
              lottery: lottery.name,
              time: formatDrawTime(startMinutes),
              weekly: getWeeklyLotteryForDate(date).name,
            })}{" "}
            <Link href={lotteryPath(lottery.code, date)}>{t("{lottery} result sheet", { lottery: lottery.name })}</Link>
          </p>
        ))}
      <ul className="lottery-cards">
        {WEEKLY_LOTTERIES.map(({ code, name, nameMl, day, jackpot, ticketPrice }) => {
          const mark = marks[code];
          return (
            <li key={code} className={mark ? "is-next" : undefined}>
              <Link href={mark ? lotteryPath(code, mark.date) : lotteryPath(code)}>
                {mark ? <span className="lc-tag">{t(mark.label)}</span> : null}
                <span className="lc-name">{t(name)}</span>
                {/* The Malayalam name under the English one. */}
                <span className="lc-ml" lang="ml">
                  {nameMl}
                </span>
                <span className="lc-meta">
                  {t("Drawn {day}, 1st prize {jackpot}, ticket {price}", { day, jackpot, price: ticketPrice })}
                </span>
                {mark ? (
                  <span className="lc-next">
                    {t("{label}: {date}, {time}", {
                      label: t(mark.label),
                      date: formatDate(mark.date),
                      time: formatDrawTime(mark.startMinutes),
                    })}
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
      <Faq heading={t("Kerala State weekly lotteries: questions and answers")} items={faq} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            webPageSchema({ path: PATH, ...titles(), date: today })["@graph"][0],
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

export default LotteriesPage;
