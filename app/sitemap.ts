import type { MetadataRoute } from "next";
import { PROFESSIONAL_PAGES, serviceHref, SERVICES, TEAM } from "@/lib/content";

const BASE = "https://valorhorses.com";

/** Every public route. SERVICES already drops the equine page when SHOW_EQUINE is false. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services",
    ...SERVICES.map((s) => serviceHref(s.slug)),
    "/veterans",
    "/first-responders",
    "/survivors",
    "/team",
    ...TEAM.map((m) => `/team/${m.slug}`),
    "/locations",
    "/fees-insurance",
    "/professionals",
    ...PROFESSIONAL_PAGES.map((p) => p.href),
    "/in-memoriam",
    "/privacy-practices",
    "/privacy",
    "/accessibility",
  ];
  return paths.map((path) => ({ url: `${BASE}${path === "/" ? "" : path}` }));
}
