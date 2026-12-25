import type { Metadata } from "next";
import { CareersPage } from "@/components/careers-page";
import { careers, site } from "@/content";

const { title, description } = careers.meta;
const image = { url: "/og.png?v=2", width: 1200, height: 630, alt: site.ogAlt };

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/careers" },
  openGraph: { type: "website", siteName: site.name, locale: "en", title, description, url: "/careers", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image.url] },
};

export default function Page() {
  return (
    <>
      {/* Came through the business card on Home: start from the glow it ended on (globals.css) */}
      <script
        dangerouslySetInnerHTML={{
          __html: "try{if(sessionStorage.getItem('card')){sessionStorage.removeItem('card');document.documentElement.classList.add('from-card')}}catch(e){}",
        }}
      />
      <div aria-hidden="true" className="card-glow card-arrive" />
      <CareersPage />
    </>
  );
}
