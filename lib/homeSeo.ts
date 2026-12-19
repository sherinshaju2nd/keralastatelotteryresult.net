/**
 * The homepage's title, description and Event data for today. They change
 * with the day and with the state of the draw (before / result out / no draw), so the homepage
 * answers dated searches such as "kerala lottery result 17.12.2026" and "karunya plus KN-654 result".
 */
import { describePostponed } from "@/components/StatusBadge";
import type { HomeData } from "./home";
import { formatDate, formatWeekday } from "./i18n/format";
import { t } from "./i18n/t";
import { SITE_URL, absoluteUrl, lotteryPath, site } from "./site";
import { drawStartIso, formatNumericDate } from "./time";

export interface HomeSeo {
  title: string;
  description: string;
  /** schema.org Event for today's draw, or null when there is no draw today. */
  event: Record<string, unknown> | null;
}

export const getHomeSeo = async (data: HomeData): Promise<HomeSeo> => {
  const { today, todayLottery, postponed, startMinutes } = data;
  const numeric = formatNumericDate(today);
  const phrase = t(site.seo.homePhrase);
  const about = t(site.seo.homeDescription);

  if (postponed) {
    return {
      title: `${phrase} ${numeric} – ${t("No Draw Today")}`,
      description: `${describePostponed(postponed, todayLottery.name)} ${about}`,
      event: null,
    };
  }

  const name = `${t(todayLottery.name)} ${data.todayCode}`.trim();
  const values = {
    phrase,
    name,
    numeric,
    dashed: numeric.replace(/\./g, "-"),
    date: formatDate(today),
    weekday: formatWeekday(today),
  };

  return {
    // The same pattern before and after the draw, so the title in search results stays stable all day.
    title: t(site.seo.homeTitleToday, values),
    description: t(site.seo.homeDescriptionToday, values),
    event: {
      "@type": "Event",
      name: t("{name} lottery draw", values),
      description: t("Kerala State lottery {lottery} draw on {date}, 1st prize {jackpot}.", {
        lottery: todayLottery.name,
        date: values.date,
        jackpot: todayLottery.jackpot,
      }),
      startDate: drawStartIso(today, startMinutes),
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      url: absoluteUrl(lotteryPath(todayLottery.code, today)),
      image: absoluteUrl("/opengraph-image.jpg"),
      location: {
        "@type": "Place",
        name: "Gorky Bhavan",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Near Bakery Junction",
          addressLocality: "Thiruvananthapuram",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
      },
      organizer: { "@type": "GovernmentOrganization", name: "Directorate of Kerala State Lotteries" },
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
  };
};
