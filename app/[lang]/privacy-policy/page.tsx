import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { initLocale } from "@/lib/i18n/locale";
import { t } from "@/lib/i18n/t";
import { CONTACT_EMAIL, OPERATOR, pageMetadata, site } from "@/lib/site";
import { CACHE_FLOOR, setCacheFloor } from "@/lib/cacheScope";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  setCacheFloor(CACHE_FLOOR.content);
  await initLocale(params);
  return pageMetadata({ title: t("Privacy policy"), description: `What ${site.name} collects when you visit, how that information is used, which service providers are involved and what rights you have.`, path: "/privacy-policy" });
};

const PrivacyPage = async ({ params }: PageProps) => {
  setCacheFloor(CACHE_FLOOR.content);
  await initLocale(params);
  return (
  <InfoPage
    title="Privacy policy"
    path="/privacy-policy"
    updated="2026-12-24"
    numbered
    sections={[
      {
        paragraphs: [
          `This Privacy Policy explains how ${site.name} ("we", "us" or "our") deals with information when you use the website ${site.domain} (the "Service").${OPERATOR ? ` The Service is run by ${OPERATOR}.` : ""} Using the Service means you agree to the practices described here.`,
        ],
      },
      {
        heading: "Purpose of the Service",
        paragraphs: [
          `${site.name} is an independent website that publishes Kerala State lottery results for information only. We are not a lottery operator, we are not affiliated with the Directorate of Kerala State Lotteries, and we do not sell tickets or handle prize claims.`,
        ],
      },
      {
        heading: "Information we collect",
        list: [
          "Data collected automatically: your IP address, browser and device type, the page you requested and when. These are recorded in standard server logs by our hosting provider.",
          "Ticket numbers you check: when you type a number into the ticket check, it is sent to our server to be compared with published results. As the Service has no accounts, it is not stored with your name or any account.",
          "Camera ticket check: if you choose to, you can check a ticket with your camera or a photo. The picture is read inside your browser and is never uploaded to us or stored. Only the number you confirm is sent to our server.",
          "Information you supply: when you email us, we receive your email address and the content of your message.",
        ],
        after: [
          "The Service works without any sign-up. Payment details, government ID numbers and lottery ticket purchase data are never collected.",
        ],
      },
      {
        heading: "How we use information",
        list: [
          "To run, secure and improve the Service.",
          "To publish Kerala State lottery result sheets and run ticket checks.",
          "To respond to your questions and requests for corrections.",
          "To comply with the law and stop abuse of the Service.",
        ],
      },
      {
        heading: "Cookies",
        paragraphs: [
          "The Service sets no advertising or tracking cookies and works without cookies. Blocking cookies in your browser does not stop any part of the Service from working.",
        ],
      },
      {
        heading: "Advertising and analytics",
        paragraphs: [
          "At present the Service shows no advertising and uses no analytics or tracking tools. Before either is introduced, this policy will be updated to name the provider, explain what it collects and describe how to opt out.",
        ],
      },
      {
        heading: "Service providers",
        list: [
          "Hosting: Vercel runs the website and, for security and reliability, keeps standard server logs such as IP address and request time.",
          "Supabase holds the lottery results database the Service reads from. Visitor data is never written to it.",
          "Emails you send to us are processed by our email provider.",
        ],
        after: ["Data processed by these providers is covered by each provider's own privacy policy."],
      },
      {
        heading: "Sharing and disclosure",
        paragraphs: ["Personal information is never sold. We share information only:"],
        list: [
          "with the providers named above, only so far as they need it to operate the Service on our behalf;",
          "if a law, regulation or legal process obliges us to;",
          "to guard our rights, our visitors or the public against fraud, misuse or security threats.",
        ],
      },
      {
        heading: "Retention and security",
        paragraphs: [
          "Personal data is kept only for as long as the purposes above need it, or as the law requires. Emails are kept until your question is settled and are deleted within 12 months. We protect information with reasonable technical and organisational measures, although no way of sending or storing data is completely secure.",
        ],
      },
      {
        heading: "Children",
        paragraphs: [
          "The Service is meant for adults aged 18 or older, and we do not knowingly collect personal information from anyone younger. If you think a minor has sent us information, contact us and we will delete it.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: ["Subject to the law where you live, you may be entitled to:"],
        list: [
          "ask us which personal data we hold about you;",
          "ask us to correct or delete it;",
          "object to certain processing or ask us to restrict it;",
          "raise a complaint with the data protection authority where you live.",
        ],
        after: [`Write to ${CONTACT_EMAIL} to use any of these rights. We respond within 30 days.`],
      },
      {
        heading: "Changes to this policy",
        paragraphs: ['We may update this policy from time to time. Changes are posted on this page with a new "Last updated" date.'],
      },
      {
        heading: "Contact us",
        paragraphs: [`Please direct any question about this policy or your data to ${OPERATOR ? `${OPERATOR}, ` : ""}${CONTACT_EMAIL}.`],
      },
    ]}
  />
  );
};

export default PrivacyPage;
