import { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { PageTransition } from "@/components/animation/PageTransition";
import { CinematicHero } from "@/components/sections/CinematicHero";
import { EnquireForm } from "@/components/forms/EnquireForm";
import { HEROES_DATA } from "@/data/heroes";

export const metadata: Metadata = constructMetadata({
  title: "Enquire Now",
  description:
    "Submit a direct enquiry to Euro Asia Group across Travel DMC, Education, or Healthcare verticals.",
  path: "/enquire/",
});

export default function EnquirePage() {
  return (
    <PageTransition>
      {/* 1. Cinematic Hero */}
      <CinematicHero {...HEROES_DATA.enquire} />

      {/* 2. Structured Corporate Enquiry Form */}
      <Section id="enquiry-content" spacing="spacious" theme="dark" className="pt-20 pb-24">
        <PageContainer size="narrow">
          <div className="ea-form-card">
            <EnquireForm />
          </div>
        </PageContainer>
      </Section>
    </PageTransition>
  );
}
