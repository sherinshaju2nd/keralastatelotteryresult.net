import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import Link from "@/components/Link";
import { initLocale } from "@/lib/i18n/locale";
import { m, t } from "@/lib/i18n/t";
import { CONTACT_EMAIL, OPERATOR, pageMetadata, site } from "@/lib/site";
import { CACHE_FLOOR, setCacheFloor } from "@/lib/cacheScope";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  setCacheFloor(CACHE_FLOOR.content);
  await initLocale(params);
  return pageMetadata({
    title: t("Contact {site}", { site: site.name }),
    description: t("Send {site} a correction, a question or feedback. For prize claims, contact the Kerala State Lotteries offices.", {
      site: site.name,
    }),
    path: "/contact",
  });
};

const SUBJECT = encodeURIComponent(`${site.name}: question`);

const ContactPage = async ({ params }: PageProps) => {
  setCacheFloor(CACHE_FLOOR.content);
  await initLocale(params);
  return (
    <InfoPage
      title={m("Contact us")}
      path="/contact"
      vars={{ site: site.name, operator: OPERATOR }}
      sections={[
        {
          paragraphs: [
            m("If a number on a {site} result sheet looks wrong, a page is not working, or you simply have feedback, send us a message and we will follow it up."),
          ],
        },
        {
          heading: m("Corrections"),
          paragraphs: [m("If a number here does not match the official result sheet, please tell us:")],
          list: [
            m("which lottery and draw it is (for instance Karunya Plus KN-654);"),
            m("the draw date;"),
            m("the wrong number and the correct one."),
          ],
          after: [m("Each correction request is checked against the official result, and confirmed mistakes are fixed as soon as possible.")],
        },
        {
          heading: m("Response time"),
          paragraphs: [
            m("Every message is read, and we usually reply within two working days. Replies to messages sent during the daily draw may take longer."),
          ],
        },
        {
          heading: m("What we cannot help with"),
          list: [
            m("Prize payment, verification or processing: we play no part in prize claims."),
            m("Ticket sales: we do not sell tickets, and Kerala lottery tickets are not available online."),
            m("Predictions or lucky numbers: these are not something we offer."),
          ],
        },
        {
          heading: m("Prize claims and official enquiries"),
          paragraphs: [
            m("Prize claims are handled by authorised lottery agents, District Lottery Offices and the Directorate of Kerala State Lotteries (Vikas Bhavan, Thiruvananthapuram), not by us. Official notices and results come from the department, on its own website and in the Kerala Government Gazette."),
          ],
        },
        {
          heading: m("About this website"),
          paragraphs: [
            OPERATOR
              ? m("{operator} runs {site}, an independent information website with no affiliation to the Government of Kerala or the Directorate of Kerala State Lotteries.")
              : m("{site} is an independent information website with no affiliation to the Government of Kerala or the Directorate of Kerala State Lotteries."),
          ],
        },
      ]}
    >
      <p className="contact-email">
        {t("Email")}: <a href={`mailto:${CONTACT_EMAIL}?subject=${SUBJECT}`}>{CONTACT_EMAIL}</a>
      </p>
      <p>
        <Link href="/schedule">{t(site.nav.schedule)}</Link>, <Link href="/check-ticket">{t(site.nav.check)}</Link>,{" "}
        <Link href="/disclaimer">{t("Disclaimer")}</Link>.
      </p>
    </InfoPage>
  );
};

export default ContactPage;
