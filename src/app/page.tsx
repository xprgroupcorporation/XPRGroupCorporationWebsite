import { AboutSection } from "@/components/about-section";
import { BrandFlight } from "@/components/brand-flight";
import { Cursor } from "@/components/cursor";
import { Gauge } from "@/components/gauge";
import { Deck } from "@/components/deck";
import { FitScreens } from "@/components/fit-screens";
import { Header, SkipLink } from "@/components/header";
import { Hero } from "@/components/hero";
import { Hud } from "@/components/hud";
import { Intro } from "@/components/intro";
import { JoinSection } from "@/components/join-section";
import { MailMenu } from "@/components/mail-menu";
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
      <SkipLink href="#about" />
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
      <MailMenu />
    </Providers>
  );
}
