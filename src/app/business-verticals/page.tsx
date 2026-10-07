import { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { PageTransition } from "@/components/animation/PageTransition";
import { VerticalsHero } from "@/components/verticals/VerticalsHero";
import { VerticalsEcosystem } from "@/components/verticals/VerticalsEcosystem";
import { ThreeVerticalsShowcase } from "@/components/verticals/ThreeVerticalsShowcase";
import { VerticalsBentoMatrix } from "@/components/verticals/VerticalsBentoMatrix";
import { VerticalsSharedStandards } from "@/components/verticals/VerticalsSharedStandards";
import { DifferentJourneys } from "@/components/verticals/DifferentJourneys";
import { VerticalsInteractive } from "@/components/verticals/VerticalsInteractive";
import { GlobalReachPreview } from "@/components/verticals/GlobalReachPreview";
import { VerticalsClosingCTA } from "@/components/verticals/VerticalsClosingCTA";

export const metadata: Metadata = constructMetadata({
  title: "Euro Asia Group | Business Verticals",
  description:
    "Discover Euro Asia Group's three core business verticals: Travel & Tourism, Education, and Healthcare. Distinct international disciplines united by a singular standard of global excellence.",
  path: "/business-verticals/",
});

export default function BusinessVerticalsPage() {
  return (
    <PageTransition>
      {/* SECTION 01 — VERTICALS HERO */}
      <VerticalsHero />

      {/* SECTION 02 — THE GROUP ECOSYSTEM */}
      <VerticalsEcosystem />

      {/* SECTION 03 — THREE VERTICALS SHOWCASE */}
      <ThreeVerticalsShowcase />

      {/* SECTION 04 — BENTO BUSINESS MATRIX */}
      <VerticalsBentoMatrix />

      {/* SECTION 05 — WHAT CONNECTS THE BUSINESSES */}
      <VerticalsSharedStandards />

      {/* SECTION 06 — DIFFERENT JOURNEYS, SAME STANDARD */}
      <DifferentJourneys />

      {/* SECTION 07 — BUSINESS VERTICAL INTERACTION */}
      <VerticalsInteractive />

      {/* SECTION 08 — GLOBAL REACH PREVIEW */}
      <GlobalReachPreview />

      {/* SECTION 09 — FINAL CLOSING CTA */}
      <VerticalsClosingCTA />
    </PageTransition>
  );
}
