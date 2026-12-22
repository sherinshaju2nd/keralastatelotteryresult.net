import Link from "@/components/Link";
import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { initLocale } from "@/lib/i18n/locale";
import { t } from "@/lib/i18n/t";
import { CONTACT_EMAIL, LEGAL_UPDATED, pageMetadata, site } from "@/lib/site";
import { CACHE_FLOOR, setCacheFloor } from "@/lib/cacheScope";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  setCacheFloor(CACHE_FLOOR.content);
  await initLocale(params);
  return pageMetadata({ title: t("Terms and conditions"), description: `The terms that apply when you use ${site.name}: for information only, not an official source, for adults 18+, and how far our liability goes.`, path: "/terms" });
};

const TermsPage = async ({ params }: PageProps) => {
  setCacheFloor(CACHE_FLOOR.content);
  await initLocale(params);
  return (
  <InfoPage
    title="Terms and conditions"
    path="/terms"
    updated={LEGAL_UPDATED}
    numbered
    closing={`Your use of ${site.name} confirms that you have read and understood these Terms and Conditions and agree to them.`}
    sections={[
      {
        paragraphs: [
          `Welcome to ${site.name} ("we", "us" or "our"). These Terms and Conditions ("Terms") set the rules for accessing and using the website ${site.domain} (the "Service"). By using the Service you accept these Terms, so please stop using it if you do not agree.`,
        ],
      },
      {
        heading: "Informational purpose only",
        paragraphs: [
          "The Service is for information only. It offers Kerala State lottery result sheets, the draw schedule, upcoming draw dates and a ticket number check.",
          "We do not sell lottery tickets, arrange purchases, take bets or pay prize claims. Nothing on the Service is a ticket, a claim form or evidence of a prize.",
        ],
      },
      {
        heading: "Unofficial service",
        paragraphs: [
          `${site.name} is not affiliated with, endorsed by or connected to the Government of Kerala, the Directorate of Kerala State Lotteries or any other government body. Lottery names and other names mentioned on the Service belong to their respective owners and are used only to describe the results.`,
        ],
      },
      {
        heading: "Accuracy of results",
        paragraphs: [
          "We aim to publish results quickly and correctly, yet data-entry mistakes, late updates, technical faults or outages can still affect them. Any draw number shown before a draw (such as an expected draw number) is an estimate.",
        ],
        note: "Important: no result on the Service is final. Before you claim a prize or throw a ticket away, check every winning ticket against the result the Directorate of Kerala State Lotteries publishes in the Kerala Government Gazette. We accept no liability for loss caused by wrong or late data.",
      },
      {
        heading: "Ticket number check",
        paragraphs: [
          "The ticket check matches the number you enter against the published results of recent draws. A match is only a guide: it is valid only for a ticket of that lottery and draw date, and whether a ticket has won is decided by the official result alone.",
        ],
      },
      {
        heading: "Who may use the Service (18+)",
        paragraphs: [
          "To use the Service you must be 18 or older, or the legal age for lottery-related content where you live, and by using it you confirm that you are. Lotteries are not lawful in every Indian state, and you are responsible for obeying the law where you are.",
        ],
      },
      {
        heading: "Acceptable use",
        list: [
          "Use of the Service is limited to personal, non-commercial purposes.",
          "Do not copy the Service in bulk by automated means or republish its pages as your own work.",
          "Do not use the Service to give anyone a false picture of a result or of who operates it.",
          "Do not interfere with the Service or try to access the systems that run it.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "The Service's design, logo, layout, text and software are owned by us or our licensors and are protected by copyright and other laws. We claim no ownership of the draw results, which are published by the Directorate of Kerala State Lotteries.",
        ],
      },
      {
        heading: "Limitation of liability",
        paragraphs: [
          `As far as the law permits, neither ${site.name} nor the people who run it are liable for any direct, indirect, incidental or consequential loss arising from your use of the Service or your inability to use it, including any decision based on a result shown here.`,
        ],
      },
      {
        heading: "Third-party links",
        paragraphs: [
          "Links on the Service may lead to other websites, official government sites among them. Those sites are outside our control, and we are not responsible for their content, terms or privacy practices.",
        ],
      },
      {
        heading: "Changes to these Terms",
        paragraphs: [
          'We may change these Terms at any time. Changes are posted on this page with a new "Last updated" date. Continuing to use the Service after a change means you accept the updated Terms.',
        ],
      },
      {
        heading: "Contact us",
        paragraphs: [`Any question about these Terms can be emailed to ${CONTACT_EMAIL}.`],
      },
    ]}
  >
    <p>
      See also our <Link href="/privacy-policy">Privacy policy</Link> and <Link href="/disclaimer">Disclaimer</Link>.
    </p>
  </InfoPage>
  );
};

export default TermsPage;
