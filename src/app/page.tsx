import { AboutSection } from "@/components/about-section";
import { BrandFlight } from "@/components/brand-flight";
import { Cursor } from "@/components/cursor";
import { Gauge } from "@/components/gauge";
import { Deck } from "@/components/deck";
import { FitScreens } from "@/components/fit-screens";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Hud } from "@/components/hud";
import { Intro } from "@/components/intro";
import { JoinSection } from "@/components/join-section";
import { MakeSection } from "@/components/make-section";
import { Providers } from "@/components/providers";
import { LockOn } from "@/components/lock-on";
import { MergeSigil } from "@/components/merge-sigil";
import { TravelSigil } from "@/components/travel-sigil";
import { StorySection } from "@/components/story-section";
import { ToolsSection } from "@/components/tools-section";

export default function Home() {
  return (
    <Providers>
      <a
        href="#about"
        className="sr-only z-[400] bg-violet px-4 py-2 font-display text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Intro />
      <Deck />
      <FitScreens />
      <TravelSigil />
      <MergeSigil />
      <LockOn />
      <Cursor />
      <Header />
      <BrandFlight />
      <main className="relative z-10">
        <Hero />
        <AboutSection />
        <MakeSection />
        <ToolsSection />
        <StorySection />
        <JoinSection />
      </main>
      <Gauge />
      <Hud />
    </Providers>
  );
}
