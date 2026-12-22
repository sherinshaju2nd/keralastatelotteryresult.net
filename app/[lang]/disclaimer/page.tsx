import Link from "@/components/Link";
import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { initLocale } from "@/lib/i18n/locale";
import { t } from "@/lib/i18n/t";
import { LEGAL_UPDATED, pageMetadata, site } from "@/lib/site";
import { CACHE_FLOOR, setCacheFloor } from "@/lib/cacheScope";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  setCacheFloor(CACHE_FLOOR.content);
  await initLocale(params);
  return pageMetadata({ title: t("Disclaimer"), description: `${site.name} is an independent results website. It is not official, sells no tickets and makes no predictions. Always check results in the Kerala Government Gazette.`, path: "/disclaimer" });
};

const DisclaimerPage = async ({ params }: PageProps) => {
  setCacheFloor(CACHE_FLOOR.content);
  await initLocale(params);
  return (
  <InfoPage
    title="Disclaimer"
    path="/disclaimer"
    updated={LEGAL_UPDATED}
    numbered
    closing="Thank you for your visit. Before you make any decision, please confirm each lottery result through official government sources."
    sections={[
      {
        paragraphs: [
          `Everything on ${site.name} is published for general information only. We want to make it easy for visitors to find Kerala State lottery results, winning numbers, prize details and draw schedules.`,
          "We take reasonable care to keep the information clear, accurate and current, but we cannot guarantee it is always complete, accurate or up to date. Using this website means you accept the terms of this Disclaimer.",
        ],
      },
      {
        heading: "No official affiliation",
        paragraphs: [
          `${site.name} is an independent information website. It is not affiliated with, authorised by, sponsored by or officially connected to the Government of Kerala or the Directorate of Kerala State Lotteries, and it does not represent any government authority.`,
          'The words "Kerala lottery" are used only to describe the subject of the information. For authentic announcements and official results, refer to the Directorate of Kerala State Lotteries and government publications.',
        ],
      },
      {
        heading: "No ticket sales or distribution",
        paragraphs: [
          "We do not sell, buy, distribute or promote Kerala lottery tickets or any other lottery tickets. We have no part in ticket sales, running draws, paying prizes or collecting payments, and we never charge a purchase or registration fee.",
          "The Lotteries (Regulation) Act, 1998 allows only State Governments to organise lotteries, and Kerala's lotteries are run under the Kerala Paper Lotteries (Regulation) Rules, 2005. Kerala State lottery tickets are paper tickets sold by authorised agents, not online. Anyone selling Kerala lottery tickets online does not act for this website or for the lottery department.",
        ],
      },
      {
        heading: "Verifying results",
        paragraphs: [
          "Now and then there may be errors, technical faults, delays or differences between this website and the official records. Check every winning number, prize amount and eligibility rule in the Kerala Government Gazette and the announcements of the Directorate of Kerala State Lotteries. The official record is always final.",
        ],
        note: "For confirming a win or claiming a prize, this website is not an official source and must not be used as one.",
      },
      {
        heading: "Accuracy and updates",
        paragraphs: [
          "Lottery information may change, and an official announcement may not be reflected here straight away. Before a draw, the expected draw number and prize structure come from earlier draws and may not match the actual draw. Content may be updated, corrected or removed at any time without notice.",
        ],
      },
      {
        heading: "No predictions, no guarantee of winning",
        paragraphs: [
          "Every lottery result is a matter of chance. This website makes no predictions, publishes no guessing or lucky numbers and promises no wins. Past results, charts and prize details are not a forecast of any future draw.",
          "The information published here is not an encouragement to spend money on lottery tickets.",
        ],
      },
      {
        heading: "Limitation of liability",
        paragraphs: ["We are not liable for direct or indirect loss, damage or inconvenience that results from:"],
        list: [
          "mistakes, inaccuracies or omissions in the lottery information shown here;",
          "any delay before a result sheet or announcement is updated here;",
          "any decision taken on the basis of information on this website;",
          "a mismatch between what we show and the official government records;",
          "money lost on lottery tickets or lottery participation;",
          "technical interruptions or the website being down.",
        ],
        after: ["Before relying on any information, visitors should verify it independently."],
      },
      {
        heading: "External links",
        paragraphs: [
          "Links on this website may lead to external websites, official government sites among them. We have no control over them and are not responsible for their accuracy, availability, security or privacy practices. You visit them at your own discretion.",
        ],
      },
      {
        heading: "Responsible use and age limit (18+)",
        paragraphs: [
          "This website's content is meant only for adults aged 18 or older. Taking part in a lottery carries financial risk, and no prize is guaranteed. Never borrow money for tickets or make financial commitments on the strength of lottery information. Nothing here is financial or investment advice.",
        ],
      },
      {
        heading: "Copyright",
        paragraphs: [
          "Without our permission, and unless the law allows it, the original text, design and other material of this website may not be reproduced, republished or put to commercial use. Any name or mark of a government department or third party remains its owner's property; naming it here implies no partnership or endorsement.",
        ],
      },
      {
        heading: "Changes to this Disclaimer",
        paragraphs: [
          "This Disclaimer may be revised when our website or the applicable requirements change. Any changes appear on this page, and by continuing to use the website you accept the updated Disclaimer as far as the law permits.",
        ],
      },
    ]}
  >
    <p>
      Questions or corrections: see our <Link href="/contact">Contact</Link> page. See also the{" "}
      <Link href="/terms">Terms and conditions</Link> and <Link href="/privacy-policy">Privacy policy</Link>.
    </p>
  </InfoPage>
  );
};

export default DisclaimerPage;
