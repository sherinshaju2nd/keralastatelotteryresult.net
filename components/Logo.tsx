import Link from "next/link";
import type { SiteConfig } from "@/sites/config";

/** The site's mark, drawn as inline SVG so it stays sharp and needs no image request. */
const Mark = ({ site }: { site: SiteConfig }) => {
  const { brand, brandDark, accent, paper, ink } = site.colors;
    return (
      <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
        <rect width="48" height="48" fill={brand} />
        <rect x="9" y="11" width="30" height="3" fill={paper} />
        <rect x="9" y="18" width="30" height="3" fill={paper} opacity=".75" />
        <rect x="9" y="25" width="30" height="3" fill={paper} opacity=".5" />
        <rect x="9" y="34" width="30" height="5" fill={accent} />
      </svg>
    );
};

const Logo = ({ site }: { site: SiteConfig }) => (
  <Link className="logo" href="/" aria-label={`${site.name} home`}>
    <Mark site={site} />
    <span className="logo-text">{site.name}</span>
  </Link>
);

export default Logo;
