import { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { PageTransition } from "@/components/animation/PageTransition";
import { TravelHero } from "@/components/travel/TravelHero";
import { TravelIntro } from "@/components/travel/TravelIntro";
import { TravelExperienceBento } from "@/components/travel/TravelExperienceBento";
import { TravelEditorialStory } from "@/components/travel/TravelEditorialStory";
import { TravelCapabilities } from "@/components/travel/TravelCapabilities";
import { TravelStats } from "@/components/travel/TravelStats";
import { TravelImmersiveBanner } from "@/components/travel/TravelImmersiveBanner";
import { TravelWhyDMC } from "@/components/travel/TravelWhyDMC";
import { TravelClosingCTA } from "@/components/travel/TravelClosingCTA";
import { TravelMomentsGallery } from "@/components/sections/TravelMomentsGallery";

export const metadata: Metadata = constructMetadata({
  title: "Travel & Tourism | Euro Asia Travel & Events DMC",
  description:
    "Euro Asia Travel & Events DMC delivers premier Destination Management Company services, bespoke leisure, corporate travel, and MICE operations across Europe and Asia.",
  path: "/business-verticals/travel/",
});

export default function TravelVerticalPage() {
  return (
    <PageTransition>
      {/* SECTION 1 — CINEMATIC HERO */}
      <TravelHero />

      {/* SECTION 2 — EDITORIAL INTRODUCTION */}
      <TravelIntro />

      {/* SECTION 3 — EXPERIENCE CATEGORIES BENTO */}
      <TravelExperienceBento />

      {/* SECTION 4 — EDITORIAL DESTINATION STORY */}
      <TravelEditorialStory />

      {/* SECTION 5 — DMC CAPABILITIES */}
      <TravelCapabilities />

      {/* SECTION 6 — TRAVEL STATISTICS */}
      <TravelStats />

      {/* SECTION 7 — IMMERSIVE IMAGE BREAK */}
      <TravelImmersiveBanner />

      {/* SECTION 8 — WHY EURO ASIA FOR TRAVEL */}
      <TravelWhyDMC />

      {/* SECTION 8B — REAL TRAVEL MOMENTS */}
      <TravelMomentsGallery id="travel-moments-gallery" theme="dark" />

      {/* SECTION 9 — FINAL CLOSING CTA */}
      <TravelClosingCTA />
    </PageTransition>
  );
}
