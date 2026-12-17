import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header, { NAV_LINKS } from "@/components/Header";
import { fontClasses } from "@/lib/fonts";
import { WEEKLY_LOTTERIES } from "@/lib/lotteries";
import { SITE_URL, lotteryPath, site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: site.seo.homeTitle, template: `%s | ${site.seo.titleSuffix}` },
  description: site.seo.homeDescription,
  keywords: site.seo.keywords,
  applicationName: site.name,
  creator: site.name,
  publisher: site.name,
  formatDetection: { telephone: false, address: false, email: false },
  // Let search results show the full snippet and the large share image.
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: { siteName: site.name, type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export const viewport: Viewport = {
  themeColor: site.colors.brand,
  width: "device-width",
  initialScale: 1,
};

/** The lotteries as a standing side index, like the tabs of a register. */
const Sidebar = () => (
  <aside className="sidebar" aria-label="Lotteries by day">
    <p className="sidebar-head">Weekly lotteries</p>
    <ul>
      {WEEKLY_LOTTERIES.map(({ code, name, day }) => (
        <li key={code}>
          <Link href={lotteryPath(code)}>
            <span>{name}</span>
            <span className="sidebar-day">{day}</span>
          </Link>
        </li>
      ))}
    </ul>
    <p className="sidebar-head">More</p>
    <ul>
      {NAV_LINKS.map(({ href, label }) => (
        <li key={href}>
          <Link href={href}>{label}</Link>
        </li>
      ))}
    </ul>
  </aside>
);

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html lang="en-IN" className={fontClasses}>
    <body>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <div className="shell">
        <Sidebar />
        <main id="main">{children}</main>
      </div>
      <Footer />
    </body>
  </html>
);

export default RootLayout;
