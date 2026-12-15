/**
 * Public address of the site, used for canonical, og:url, og:image, the sitemap and JSON-LD.
 * Set SITE_URL (or NEXT_PUBLIC_SITE_URL) when building to use a custom domain.
 * Until then it is the Cloudflare address, never localhost.
 */
const raw = process.env.SITE_URL ?? process.env.NEXT_PUBLIC_SITE_URL ?? "https://xpr.xprgroupcorporation.workers.dev";

export const siteUrl = raw.replace(/\/+$/, "");
