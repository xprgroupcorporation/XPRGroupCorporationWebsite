import type { Metadata, Viewport } from "next";
import { Cinzel, Chakra_Petch } from "next/font/google";
import "./globals.css";
import { links, site } from "@/content";
import { siteUrl } from "@/lib/site-url";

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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  keywords: [
    "XPR Group Corporation",
    "XPR Studio",
    "Roblox tools",
    "Roblox plugins",
    "MAS Framework",
    "Thailand",
  ],
  alternates: { canonical: `${siteUrl}/` },
  openGraph: {
    type: "website",
    title: site.title,
    description: site.description,
    siteName: site.name,
    locale: "en",
    url: `${siteUrl}/`,
    // Built from the XPR logo. Replace public/og.png with a final 1200x630 design if you like.
    images: [{ url: "/og.png?v=2", width: 1200, height: 630, alt: site.ogAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/og.png?v=2"],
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
  "@id": `${siteUrl}/#organization`,
  name: "XPR Group Corporation",
  alternateName: "XPR Group Corporation (Thailand)",
  url: siteUrl,
  logo: `${siteUrl}/assets/xpr-logo-512.png`,
  description: site.description,
  foundingLocation: { "@type": "Place", name: "Thailand" },
  sameAs: [links.github, links.discord, links.roblox, links.youtube, links.tiktok, links.instagram],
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
        {/* Upright phones draw the page 640px wide and scale it down, like "desktop site"
            but in the stacked layout. html.phone in globals.css goes with this. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var q=matchMedia('(orientation: portrait)');function f(){var p=q.matches&&Math.min(screen.width,screen.height)<640,c=p?'width=640':'width=device-width, initial-scale=1';document.documentElement.classList.toggle('phone',p);document.querySelectorAll('meta[name=viewport]').forEach(function(m){if(m.content!==c)m.content=c})}f();q.addEventListener('change',f);new MutationObserver(f).observe(document.head,{childList:true})})()",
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
