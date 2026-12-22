import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import JsonLd from "@/components/JsonLd";
import Link from "@/components/Link";
import { LOGO } from "@/lib/brand";
import { initLocale } from "@/lib/i18n/locale";
import { m, t } from "@/lib/i18n/t";
import { CONTACT_EMAIL, OPERATOR, SITE_URL, absoluteUrl, pageMetadata, site } from "@/lib/site";
import { CACHE_FLOOR, setCacheFloor } from "@/lib/cacheScope";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  setCacheFloor(CACHE_FLOOR.content);
  await initLocale(params);
  return pageMetadata({
    title: t("About {site}", { site: site.name }),
    description: t("About {site}: who runs it, where its result sheets come from, how errors are fixed and what it does not do.", {
      site: site.name,
    }),
    path: "/about",
  });
};

const AboutPage = async ({ params }: PageProps) => {
  setCacheFloor(CACHE_FLOOR.content);
  await initLocale(params);
  return (
    <InfoPage
      title={m("About {site}")}
      path="/about"
      vars={{ site: site.name, operator: OPERATOR }}
      sections={[
        { paragraphs: site.about },
        {
          heading: m("Who runs this website"),
          paragraphs: [
            OPERATOR
              ? m("{site} is an independent information service operated by {operator}.")
              : m("{site} is an independent information service, run privately."),
            m("It has no official status: neither the Government of Kerala nor the Directorate of Kerala State Lotteries operates or endorses it, and it is not affiliated with either."),
          ],
        },
        {
          heading: m("Where the numbers come from"),
          paragraphs: [
            m("After each draw, results are copied from the result sheet issued by the Directorate of Kerala State Lotteries. While a draw is running, numbers are added as they are read out, beginning with the 1st prize."),
            m("Every draw takes place at Gorky Bhavan, Thiruvananthapuram, at 3:00 PM IST for weekly lotteries and 2:00 PM IST for bumper lotteries."),
          ],
        },
        {
          heading: m("How we handle mistakes"),
          paragraphs: [
            m("Mistakes in copying numbers are possible. If we spot one, or a visitor tells us about one, we compare it with the official result and fix the page. Only the Kerala Government Gazette result counts for a claim, so always check your ticket against it."),
          ],
        },
        {
          heading: m("What we do not do"),
          list: [
            m("No lottery tickets are sold or delivered by us, and Kerala State lottery tickets cannot lawfully be purchased online."),
            m("Predictions and guessing numbers are never published on this site."),
            m("We will never ask you for money, bank details or a fee in order to release a prize."),
            m("We do not process, verify or pay prize claims."),
          ],
        },
        {
          heading: m("How the website is funded"),
          paragraphs: [
            m("Using the website costs nothing, and it shows no advertising at present. Any advertising added later will be clearly labelled and will not affect the results we publish."),
          ],
        },
      ]}
    >
      <p>
        {t("Contact")}: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. <Link href="/contact">{t("Contact")}</Link>,{" "}
        <Link href="/disclaimer">{t("Disclaimer")}</Link>, <Link href="/terms">{t("Terms and conditions")}</Link>,{" "}
        <Link href="/privacy-policy">{t("Privacy policy")}</Link>.
      </p>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: absoluteUrl("/about"),
          name: t("About {site}", { site: site.name }),
          mainEntity: {
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: site.name,
            url: SITE_URL,
            logo: `${SITE_URL}${LOGO.png}`,
            email: CONTACT_EMAIL,
            description: t(site.tagline),
          },
        }}
      />
    </InfoPage>
  );
};

export default AboutPage;
