import type { Metadata } from "next";
import InteriorPage from "@/components/InteriorPage";
import { legalLinks, siteLinks } from "../site-links";

export const metadata: Metadata = { title: "Plan du site · Glo" };

export default function SiteMapPage() {
  return (
    <InteriorPage title="Plan du site">
      <nav aria-label="Pages Glo">
        <ul className="link-directory">
          {[...siteLinks, ...legalLinks].filter(({ path }) => path !== "/plan-du-site/").map(({ path, label }) => (
            <li key={path}><a href={path} className="site-link">{label}</a></li>
          ))}
        </ul>
      </nav>
    </InteriorPage>
  );
}
