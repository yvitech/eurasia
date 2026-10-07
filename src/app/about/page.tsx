import { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { PageTransition } from "@/components/animation/PageTransition";
import { AboutHero } from "@/components/about/AboutHero";
import { WhoWeAre } from "@/components/about/WhoWeAre";
import { EcosystemDiagram } from "@/components/about/EcosystemDiagram";
import { PhilosophyPrinciples } from "@/components/about/PhilosophyPrinciples";
import { VisionSection } from "@/components/about/VisionSection";
import { ValuesSection } from "@/components/about/ValuesSection";
import { PeopleFirst } from "@/components/about/PeopleFirst";
import { GlobalMindset } from "@/components/about/GlobalMindset";
import { ValueJourney } from "@/components/about/ValueJourney";
import { GroupSynergy } from "@/components/about/GroupSynergy";
import { CorporateClosing } from "@/components/about/CorporateClosing";

export const metadata: Metadata = {
  ...constructMetadata({
    description:
      "Euro Asia Group stewards an international enterprise connecting people, institutions, and cross-border opportunities across Travel & Tourism, Education, and Healthcare.",
    path: "/about/",
  }),
  title: "Euro Asia Group | About Us",
};

export default function AboutPage() {
  return (
    <PageTransition>
      {/* SECTION 01 — CORPORATE HERO */}
      <AboutHero />

      {/* SECTION 02 — WHO WE ARE */}
      <WhoWeAre />

      {/* SECTION 03 — THE EURO ASIA ECOSYSTEM */}
      <EcosystemDiagram />

      {/* SECTION 04 — OUR PHILOSOPHY */}
      <PhilosophyPrinciples />

      {/* SECTION 05 — OUR VISION */}
      <VisionSection />

      {/* SECTION 06 — OUR VALUES */}
      <ValuesSection />

      {/* SECTION 07 — PEOPLE + CUSTOMER FIRST */}
      <PeopleFirst />

      {/* SECTION 08 — GLOBAL PRESENCE */}
      <GlobalMindset />

      {/* SECTION 09 — HOW WE CREATE VALUE */}
      <ValueJourney />

      {/* SECTION 10 — ONE GROUP, THREE VERTICALS */}
      <GroupSynergy />

      {/* SECTION 11 — CORPORATE CLOSING */}
      <CorporateClosing />
    </PageTransition>
  );
}
