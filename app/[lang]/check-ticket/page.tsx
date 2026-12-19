import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "@/components/Link";
import TicketForm from "@/components/TicketForm";
import { getDrawTitle, getLatestDraws } from "@/lib/draws";
import { formatDate } from "@/lib/i18n/format";
import { initLocale } from "@/lib/i18n/locale";
import { t, tCount } from "@/lib/i18n/t";
import { findTicketMatches, parseTicketInput } from "@/lib/prizes";
import { lotteryPath, pageMetadata, site } from "@/lib/site";

/** How many recent draws the checker compares against (about five weeks). */
const DRAWS_CHECKED = 36;

interface CheckPageProps {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ n?: string | string[] }>;
}

export const generateMetadata = async ({ params }: CheckPageProps): Promise<Metadata> => {
  await initLocale(params);
  return pageMetadata({
    title: t("Check a Kerala lottery ticket number"),
    description: t("Type a Kerala State lottery ticket number on {site} and compare it with the full prize lists of recent draws.", {
      site: site.name,
    }),
    path: "/check-ticket",
  });
};

const CheckTicketPage = async ({ params, searchParams }: CheckPageProps) => {
  await initLocale(params);
  const { n } = await searchParams;
  const raw = (Array.isArray(n) ? n[0] : n)?.slice(0, 20) ?? "";
  const input = parseTicketInput(raw);
  const draws = raw && input.valid ? await getLatestDraws(DRAWS_CHECKED) : [];
  const matches = findTicketMatches(input, draws);
  const number = raw.toUpperCase();

  return (
    <div className="wrap stack">
      <Breadcrumbs items={[{ label: t(site.nav.check), path: "/check-ticket" }]} />
      <header className="page-head">
        <h1>{t("Check a ticket number")}</h1>
        <p className="lead">
          {t("The check covers the full prize lists of the last {count} draws. Add the series letters and all six digits so the top prizes are included too.", {
            count: DRAWS_CHECKED,
          })}
        </p>
      </header>
      <section className="panel">
        <TicketForm defaultValue={raw} />
      </section>

      {raw && !input.valid && (
        <p className="alert" role="alert">
          {t("This is not a valid ticket number. Enter two letters and six digits (DN 814011), or only the last four digits.")}
        </p>
      )}

      {raw && input.valid && draws.length === 0 && (
        <p className="alert" role="alert">
          {t("The ticket could not be checked because the results did not load. Please try again shortly.")}
        </p>
      )}

      {raw && input.valid && draws.length > 0 && (
        <section aria-live="polite" aria-labelledby="outcome-heading">
          <h2 id="outcome-heading">
            {matches.length > 0
              ? t("{prizes} for {number}", {
                  prizes: tCount(matches.length, "{count} possible prize", "{count} possible prizes"),
                  number,
                })
              : t("No prize found for {number}", { number })}
          </h2>
          {matches.length === 0 ? (
            <p className="empty">
              {t("This number does not appear in the prize lists of the last {count} draws.", { count: draws.length })}
              {input.hasSeries ? "" : ` ${t("Only the lower prize tiers were compared; enter the series letters as well to check the top prizes.")}`}
            </p>
          ) : (
            <ul className="match-list">
              {matches.map(({ draw, tier, matchedTicket, seriesUnchecked }) => (
                <li key={`${draw.lottery_code}-${draw.draw_date}-${tier.key}-${matchedTicket}`}>
                  <p className="match-prize">
                    {t(tier.label)} {tier.amount}
                  </p>
                  <p>
                    <Link href={lotteryPath(draw.lottery_code, draw.draw_date)}>
                      {t(getDrawTitle(draw))} {draw.draw_code}, {formatDate(draw.draw_date)}
                    </Link>
                    {": "}
                    {t("winning number {ticket}", { ticket: matchedTicket })}
                  </p>
                  {seriesUnchecked && (
                    <p className="match-note">
                      {t("Just the digits were compared. For this prize the series letters must match as well.")}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
          <p className="match-note">
            {t("A match is valid only when your ticket is for the same lottery and draw date. Check the Gazette result before you make a claim.")}
          </p>
        </section>
      )}

      <section className="prose" aria-labelledby="how-heading">
        <h2 id="how-heading">{t("How the Kerala State lottery ticket check works")}</h2>
        <p>
          {t(
            "Every Kerala State lottery ticket number is a two-letter series followed by six digits, such as DN 814011. Only the exact ticket wins the 1st, 2nd and 3rd prizes and the consolation prize, so type the series and all six digits to check those.",
          )}
        </p>
        <p>
          {t(
            "From the 4th prize onwards, the result sheet gives four-digit numbers. A ticket of that lottery wins if it ends in those four digits, in any series. The checker looks at every prize tier of the last {count} draws and shows each possible prize with its draw date.",
            { count: DRAWS_CHECKED },
          )}
        </p>
      </section>
    </div>
  );
};

export default CheckTicketPage;
