import { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { PageTransition } from "@/components/animation/PageTransition";
import { CinematicHero } from "@/components/sections/CinematicHero";
import { HEROES_DATA } from "@/data/heroes";
import { EDUCATION_DATA } from "@/data/education";
import { BookOpen } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Education | Business Verticals",
  description:
    "Euro Asia Group Education division foundation and international academic linkages preview.",
  path: "/business-verticals/education/",
});

export default function EducationVerticalPage() {
  return (
    <PageTransition>
      {/* 1. Cinematic Hero */}
      <CinematicHero {...HEROES_DATA.education} />

      {/* 2. Division Focus Areas */}
      <Section id="education-content" spacing="spacious" theme="dark">
        <PageContainer>
          <SectionHeading
            eyebrow="Division Focus Areas"
            title="Strategic Academic Pillars"
              description="Structural areas guiding Euro Asia Group educational initiatives."
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: "1.5rem",
                marginBottom: "3rem",
              }}
            >
              {EDUCATION_DATA.focusAreas.map((area) => (
                <GlassCard key={area.title} variant="dark" style={{ padding: "1.75rem" }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "10px",
                      backgroundColor: "rgba(245, 166, 35, 0.2)",
                      color: "var(--brand-gold)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "1rem",
                    }}
                  >
                    <BookOpen size={20} />
                  </div>
                  <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#FFFFFF", fontSize: "1.1rem", marginBottom: "0.5rem" }}>
                    {area.title}
                  </h4>
                  <p style={{ fontSize: "0.8125rem", color: "rgba(255, 255, 255, 0.65)", lineHeight: "1.55" }}>
                    {area.description}
                  </p>
                </GlassCard>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "1rem",
                paddingTop: "1.5rem",
                borderTop: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              <Button href="/business-verticals/" variant="outline">
                ← All Business Verticals
              </Button>
              <Button href="/contact/" variant="gold">
                Register Academic Interest
              </Button>
            </div>
        </PageContainer>
      </Section>
    </PageTransition>
  );
}
