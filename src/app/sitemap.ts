import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

export const dynamic = "force-static";

/** One entry for each page. Sections are slides on the same page, not separate addresses. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/careers`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
  ];
}
