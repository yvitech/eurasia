import { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { PageTransition } from "@/components/animation/PageTransition";
import { CinematicHero } from "@/components/sections/CinematicHero";
import { HEROES_DATA } from "@/data/heroes";
import { CharterIntro } from "@/components/charter/CharterIntro";
import { CharterSolutions } from "@/components/charter/CharterSolutions";
import { CharterWhyUs } from "@/components/charter/CharterWhyUs";
import { CharterProcess } from "@/components/charter/CharterProcess";
import { CharterUseCases } from "@/components/charter/CharterUseCases";
import { CharterClosingCTA } from "@/components/charter/CharterClosingCTA";

export const metadata: Metadata = constructMetadata({
  title: "Charter Flights | Euro Asia Group",
  description:
    "Explore tailored charter flight solutions from Euro Asia Group for private, corporate, group, and specialist travel.",
  path: "/business-verticals/charter-flights/",
});

export default function CharterFlightsPage() {
  return (
    <PageTransition>
      {/* 1. CINEMATIC HERO */}
      <CinematicHero {...HEROES_DATA.charterFlights} />

      {/* 2. EDITORIAL INTRODUCTION */}
      <CharterIntro />

      {/* 3. CHARTER SOLUTIONS (4 SERVICE CARDS) */}
      <CharterSolutions />

      {/* 4. WHY CHARTER FLIGHTS (4 VALUE BLOCKS) */}
      <CharterWhyUs />

      {/* 5. HOW IT WORKS (HORIZONTAL PROCESS) */}
      <CharterProcess />

      {/* 6. USE CASES BENTO */}
      <CharterUseCases />

      {/* 7. CLOSING CTA */}
      <CharterClosingCTA />
    </PageTransition>
  );
}
