import { FirstPrize, PrizeTiers } from "@/components/DrawResult";
import NextBumper from "@/components/NextBumper";
import ResultList from "@/components/ResultList";
import { getDrawTitle, type Draw } from "@/lib/draws";
import ScreenTabs from "@/components/ScreenTabs";
import type { HomeData } from "@/lib/home";
import { formatDate, formatWeekday } from "@/lib/i18n/format";
import { t } from "@/lib/i18n/t";
import { addDays, formatNumericDate } from "@/lib/time";
import { FullResultLink, HomeFaq, NoResults, TodayDrawCard, TodayStatus } from "./blocks";
import StateGuide, { StateDisclaimer, StateIntro } from "./StateGuide";
import { screenTab } from "@/lib/screenTabs";

/**
 * "Kerala State Lottery Result Today, Saturday 19.12.2026: Karunya KR-780 Full Prize List".
 * The date and the draw number never break across lines.
 */
const StateHeading = ({ data: { today, todayLottery, todayCode } }: { data: HomeData }) => (
  <h1>
    {t("Kerala State Lottery Result Today,")} {formatWeekday(today)} <span className="nowrap">{formatNumericDate(today)}</span>:{" "}
    {t(todayLottery.name)} <span className="nowrap">{todayCode}</span> {t("Full Prize List")}
  </h1>
);

/** One draw as a ruled result sheet: its facts, the 1st prize and every other tier in one table. */
const ResultSheet = ({ draw, title }: { draw: Draw; title: string }) => (
  <section className="result-sheet" aria-labelledby={`sheet-${draw.draw_date}`}>
    <h2 id={`sheet-${draw.draw_date}`}>{title}</h2>
    <dl className="facts">
      <div>
        <dt>{t("Draw date")}</dt>
        <dd>
          {formatDate(draw.draw_date)} ({formatWeekday(draw.draw_date)})
        </dd>
      </div>
      <div>
        <dt>{t("Draw number")}</dt>
        <dd>{draw.draw_code}</dd>
      </div>
      <div>
        <dt>{t("Venue")}</dt>
        <dd>{t("Gorky Bhavan, Thiruvananthapuram")}</dd>
      </div>
    </dl>
    <FirstPrize draw={draw} />
    <PrizeTiers draw={draw} layout="table" />
    <p>
      <FullResultLink draw={draw} label="Open this result sheet on its own page" />
    </p>
  </section>
);

/** Tabs of this screen on phones. The first one holds every section the others do not name. */
const TABS = [
  screenTab("result", t("Result")),
  screenTab("draw", t("Details"), ["glance-heading", "official-heading", "tiers-explained-heading", "facts-heading", "live-heading"], [".state-intro"]),
  screenTab("recent", t("Recent"), ["recent-heading", "archive-heading"]),
  screenTab("guide", t("Guide"), ["check-heading", "claim-heading", "buy-heading", "week-heading", "bumper-calendar-heading", "history-heading", "draw-method-heading", "about-site-heading", "faq-heading", "disclaimer-heading"]),
];

/**
 * State site: a register-style page. Before today's 1st prize is out, today's draw notice with its
 * timer comes first and yesterday's full result sheet follows it; once the 1st prize is out, today's
 * sheet takes the top. The long reference text follows.
 */
const StateHome = ({ data }: { data: HomeData }) => {
  const { today, todayDraw } = data;
  // Before the start time the last result is "featured"; from the start time it is "previous".
  const last = todayDraw ? null : (data.featured ?? data.previous);
  const lastIsYesterday = last?.draw_date === addDays(today, -1);
  return (
    <ScreenTabs label={t("Parts of this page")} tabs={TABS}>
    <div className="stack">
      <header className="page-head">
        <StateHeading data={data} />
      </header>
      {todayDraw ? (
        <>
          <TodayStatus data={data} />
          <ResultSheet
            draw={todayDraw}
            title={t("Today's result sheet: {lottery} {code}", { lottery: t(getDrawTitle(todayDraw)), code: todayDraw.draw_code })}
          />
        </>
      ) : (
        <>
          <TodayDrawCard data={data} />
          {last ? (
            <ResultSheet
              draw={last}
              title={t(lastIsYesterday ? "Yesterday's result sheet: {lottery} {code}" : "Last result sheet: {lottery} {code}", {
                lottery: t(getDrawTitle(last)),
                code: last.draw_code,
              })}
            />
          ) : data.awaiting ? null : (
            <NoResults data={data} />
          )}
        </>
      )}
      <NextBumper bumper={data.nextBumper} />
      <StateIntro data={data} />
      <StateGuide data={data} />
      <section aria-labelledby="recent-heading">
        <h2 id="recent-heading">{t("Recent Kerala State lottery results")}</h2>
        <ResultList draws={data.recent.slice(0, 12)} />
      </section>
      <HomeFaq data={data} />
      <StateDisclaimer />
    </div>
    </ScreenTabs>
  );
};

export default StateHome;
