import Countdown from "@/components/Countdown";
import { FirstPrize } from "@/components/DrawResult";
import Faq from "@/components/Faq";
import Link from "@/components/Link";
import StatusBadge, { describePostponed, postponedLabel } from "@/components/StatusBadge";
import { getDrawTitle, type Draw } from "@/lib/draws";
import type { HomeData } from "@/lib/home";
import { getWeeklyLotteryForDate } from "@/lib/lotteries";
import { formatDate, formatWeekday } from "@/lib/i18n/format";
import { t } from "@/lib/i18n/t";
import { lotteryPath, site } from "@/lib/site";
import { formatDrawTime, formatNumericDate } from "@/lib/time";
import type { FaqItem } from "@/sites/config";

/** "Karunya Plus KN-123, Thursday 17 December 2026". */
export const DrawLine = ({ draw }: { draw: Draw }) => (
  <p className="draw-line">
    <Link href={lotteryPath(draw.lottery_code)}>{t(getDrawTitle(draw))}</Link> <span>{draw.draw_code}</span>
    <time dateTime={draw.draw_date}>
      {formatWeekday(draw.draw_date)}, {formatDate(draw.draw_date)}
    </time>
  </p>
);

/**
 * Today's draw at a glance: a holiday or postponed notice, the live / complete status once the
 * draw has started, or the lottery name with a countdown before it. On a bumper day the bumper
 * is today's draw (2 PM) and takes the place of the weekly lottery.
 */
export const TodayStatus = ({ data }: { data: HomeData }) => {
  const { today, todayLottery, todayDraw, postponed, status, complete, isBumperDay, startMinutes, awaiting } = data;
  const lottery = todayLottery.name;
  const todayPath = lotteryPath(todayLottery.code, today);

  if (postponed && !todayDraw) {
    return (
      <div className="status is-postponed">
        <div className="status-body">
          <StatusBadge kind="postponed" label={postponedLabel(postponed)} />
          <p className="status-text">{describePostponed(postponed, lottery)}</p>
        </div>
      </div>
    );
  }

  if (todayDraw || status) {
    const finished = status === "completed" || (status !== "live" && complete);
    return (
      <div className="status is-in">
        <div className="status-body">
          <StatusBadge kind={finished ? "completed" : "live"} />
          <p className="status-text">
            {finished
              ? t("Today's {lottery} result is complete.", { lottery })
              : t("Today's {lottery} numbers are being announced, and each new one shows here within seconds.", { lottery })}
          </p>
          <Link className="status-link" href={todayPath}>
            {finished
              ? t("See the complete {lottery} result", { lottery })
              : t("Follow the {lottery} draw live", { lottery })}
          </Link>
        </div>
      </div>
    );
  }

  // The draw has started but no number is out yet: the "awaiting" block already says so.
  if (awaiting) {
    return (
      <div className="status is-in">
        <div className="status-body">
          <Link className="status-link" href={todayPath}>
            {t("Follow today's {lottery} draw on its result sheet page", { lottery })}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="status">
      <div className="status-body">
        <p className="status-text">
          {t("{lottery} is drawn today, {weekday}, at {time}.", {
            weekday: formatWeekday(today),
            lottery,
            time: formatDrawTime(startMinutes),
          })}
        </p>
        <Link className="status-link" href={todayPath}>
          {t("Today's {lottery} draw: countdown, prize structure and result sheet", { lottery })}
        </Link>
        {isBumperDay ? (
          <p className="status-extra">
            {t("Bumper day ({jackpot} 1st prize): there is no {weekly} draw today.", {
              jackpot: todayLottery.jackpot,
              weekly: getWeeklyLotteryForDate(today).name,
            })}
          </p>
        ) : null}
      </div>
      <Countdown startMinutes={startMinutes} />
    </div>
  );
};

export const AboutBlock = () => (
  <section className="prose" aria-labelledby="about-heading">
    <h2 id="about-heading">{t(site.home.aboutHeading)}</h2>
    {site.home.aboutParagraphs.map((paragraph) => (
      <p key={paragraph.slice(0, 32)}>{t(paragraph)}</p>
    ))}
  </section>
);

/**
 * The site's own homepage questions (also used for the FAQ structured data), filled with today's
 * draw. On a holiday or postponed day the first answer says so instead of naming a draw.
 */
export const getHomeFaq = (data: HomeData): FaqItem[] => {
  const { today, todayLottery, todayCode, startMinutes, postponed } = data;
  const values = {
    lottery: todayLottery.name,
    code: todayCode,
    weekday: formatWeekday(today),
    date: formatDate(today),
    time: formatDrawTime(startMinutes),
  };
  return site.home.faq.map(({ q, a }, index) => ({
    q: t(q),
    a: postponed && index < 2 ? describePostponed(postponed, todayLottery.name) : t(a, values).replace(/\s+/g, " "),
  }));
};

export const HomeFaq = ({ data }: { data: HomeData }) => <Faq heading={t(site.home.faqHeading)} items={getHomeFaq(data)} />;

/** `label` is English source text. */
export const FullResultLink = ({ draw, label = "Open the full result" }: { draw: Draw; label?: string }) => (
  <Link className="btn btn-quiet" href={lotteryPath(draw.lottery_code, draw.draw_date)}>
    {t(label)}
  </Link>
);

/**
 * Shown where the featured result goes when there is none: while today's draw is being awaited
 * it says so (the page is about today from the start time on); otherwise results failed to load.
 */
export const NoResults = ({ data }: { data: HomeData }) =>
  data.awaiting ? (
    <div className="awaiting">
      <StatusBadge kind="live" label={data.phase === "live" ? "Draw in progress" : "Result awaited"} />
      <p className="awaiting-title">
        {t(data.todayLottery.name)}, {formatDate(data.today)}
      </p>
      <p>
        {t(
          "The {lottery} draw began at {time} today. The 1st prize number shows here as soon as it is read out, and the page refreshes on its own.",
          { lottery: data.todayLottery.name, time: formatDrawTime(data.startMinutes) },
        )}
      </p>
    </div>
  ) : (
    <p className="empty">{t("The result sheets could not be loaded at the moment. Please refresh the page in a little while.")}</p>
  );

/** The latest earlier result, moved to the lower part of the page while today's draw is awaited. */
export const PreviousResult = ({ data }: { data: HomeData }) =>
  data.previous ? (
    <section className="panel" aria-labelledby="previous-heading">
      <h2 id="previous-heading">{t("Previous result")}</h2>
      <DrawLine draw={data.previous} />
      <FirstPrize draw={data.previous} />
      <p className="previous-links">
        <FullResultLink draw={data.previous} />{" "}
        <Link className="btn btn-quiet" href="/yesterday">
          {t("Yesterday's result page")}
        </Link>
      </p>
    </section>
  ) : null;

/**
 * Today's draw at the top of the homepage while its first prize is not out yet: the lottery,
 * draw number, first prize and a large countdown. From the start time it says the draw is on and
 * the result is awaited; on a holiday or postponed day it shows the notice instead.
 */
export const TodayDrawCard = ({ data }: { data: HomeData }) => {
  const { today, todayLottery, todayCode, startMinutes, postponed, awaiting, phase, status, isBumperDay } = data;
  const lottery = todayLottery.name;
  const name = `${t(lottery)} ${todayCode}`.trim();
  const todayPath = lotteryPath(todayLottery.code, today);
  const time = formatDrawTime(startMinutes);
  const started = awaiting || status === "live";

  return (
    <section className={`draw-notice${postponed ? " is-off" : started ? " is-live" : ""}`} aria-labelledby="draw-notice-name">
      <div className="dn-bar">
        <span className="dn-label">
          {t("Today's draw")} · {formatWeekday(today)} {formatNumericDate(today)}
        </span>
        {postponed ? (
          <StatusBadge kind="postponed" label={postponedLabel(postponed)} />
        ) : started ? (
          <StatusBadge kind="live" label={phase === "after" ? "Result awaited" : "Draw in progress"} />
        ) : null}
      </div>
      <h2 id="draw-notice-name" className="dn-name">
        {name}
      </h2>
      <dl className="dn-facts">
        <div>
          <dt>{t("1st prize")}</dt>
          <dd>{t(todayLottery.jackpot)}</dd>
        </div>
        <div>
          <dt>{t("Draw time")}</dt>
          <dd>{time} IST</dd>
        </div>
        <div>
          <dt>{t("Ticket")}</dt>
          <dd>{todayLottery.ticketPrice}</dd>
        </div>
      </dl>
      {isBumperDay ? (
        <p className="dn-bumper">
          {t("{weekly} is not drawn today: the {lottery} takes its place on the result sheet.", {
            lottery,
            weekly: getWeeklyLotteryForDate(today).name,
          })}
        </p>
      ) : null}

      {postponed ? (
        <p className="dn-note">{describePostponed(postponed, lottery)}</p>
      ) : started ? (
        <p className="dn-note">
          {t(
            "The {lottery} draw has been under way since {time}. Prizes are added to the result sheet as they are read out, from the 1st prize down, and this page refreshes on its own.",
            { lottery, time },
          )}
        </p>
      ) : (
        <div className="dn-clock">
          <p className="dn-clock-label">{t("Draw begins in")}</p>
          <Countdown date={today} startMinutes={startMinutes} />
        </div>
      )}

      <Link className="dn-cta" href={todayPath}>
        {started ? t("Follow the {lottery} result sheet live", { lottery }) : t("Open the {name} result sheet", { name })}
      </Link>
    </section>
  );
};
