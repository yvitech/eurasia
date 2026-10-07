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
import { HEALTHCARE_DATA } from "@/data/healthcare";
import { Activity } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Healthcare | Business Verticals",
  description:
    "Euro Asia Group Healthcare division foundation and medical facilitation network preview.",
  path: "/business-verticals/healthcare/",
});

export default function HealthcareVerticalPage() {
  return (
    <PageTransition>
      {/* 1. Cinematic Hero */}
      <CinematicHero {...HEROES_DATA.healthcare} />

      {/* 2. Division Focus Areas */}
      <Section id="healthcare-content" spacing="spacious" theme="dark">
        <PageContainer>
          <SectionHeading
            eyebrow="Division Focus Areas"
            title="Strategic Healthcare Pillars"
              description="Structural areas guiding Euro Asia Group healthcare initiatives."
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: "1.5rem",
                marginBottom: "3rem",
              }}
            >
              {HEALTHCARE_DATA.focusAreas.map((area) => (
                <GlassCard key={area.title} variant="dark" style={{ padding: "1.75rem" }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "10px",
                      backgroundColor: "rgba(7, 135, 154, 0.2)",
                      color: "var(--brand-teal-light)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "1rem",
                    }}
                  >
                    <Activity size={20} />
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
              <Button href="/contact/" variant="primary">
                Inquire with Healthcare Desk
              </Button>
            </div>
        </PageContainer>
      </Section>
    </PageTransition>
  );
}
