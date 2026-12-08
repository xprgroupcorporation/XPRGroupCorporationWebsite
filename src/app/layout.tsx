import type { Metadata, Viewport } from "next";
import { Cinzel, Chakra_Petch } from "next/font/google";
import "./globals.css";
import { links, site } from "@/content";

const display = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display",
  display: "swap",
});

const body = Chakra_Petch({
  subsets: ["latin", "thai"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  keywords: [
    "XPR Group",
    "Roblox tools",
    "Roblox plugins",
    "MAS Framework",
    "SnapCursorX",
    "Thailand",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: site.title,
    description: site.description,
    siteName: site.name,
    url: "/",
    // Built from the XPR logo. Replace public/og.png with a final 1200x630 design if you like.
    images: [{ url: "/og.png", width: 1200, height: 630, alt: site.ogAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050407",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  description: site.description,
  sameAs: [
    links.github,
    links.youtube,
    links.tiktok,
    links.instagram,
    links.discord,
    links.medal,
    links.roblox,
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning className="bg-ink font-body text-bone antialiased">
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement;d.classList.add('js');try{history.scrollRestoration='manual'}catch(e){}function r(){d.classList.add('fonts-ready')}function g(){requestAnimationFrame(function(){requestAnimationFrame(function(){document.fonts?document.fonts.ready.then(r):r()})})}document.readyState==='loading'?document.addEventListener('DOMContentLoaded',g):g()})()",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
