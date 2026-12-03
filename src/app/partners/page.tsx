import { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { PageTransition } from "@/components/animation/PageTransition";
import { CinematicHero } from "@/components/sections/CinematicHero";
import { TravelMomentsGallery } from "@/components/sections/TravelMomentsGallery";
import { TRAVEL_MOMENTS } from "@/data/experiences";
import { HEROES_DATA } from "@/data/heroes";
import { PARTNER_ECOSYSTEM } from "@/data/partners";
import { Handshake } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Partners",
  description:
    "Euro Asia Group strategic partnership architecture across hospitality, transport, education, and healthcare.",
  path: "/partners/",
});

export default function PartnersPage() {
  return (
    <PageTransition>
      {/* 1. Cinematic Hero */}
      <CinematicHero {...HEROES_DATA.partners} />

      {/* 2. Partner Categories */}
      <Section id="partners-content" spacing="spacious" theme="gradient" className="pt-20 pb-24">
        <PageContainer>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "2rem",
              marginBottom: "3.5rem",
            }}
          >
            {PARTNER_ECOSYSTEM.categories.map((cat) => (
              <GlassCard key={cat.title} variant="dark" interactive style={{ padding: "2rem" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "1.25rem",
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "12px",
                      backgroundColor: "rgba(7, 135, 154, 0.2)",
                      color: "var(--brand-teal-light)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Handshake size={22} />
                  </div>
                  <span
                    style={{
                      fontSize: "0.6875rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      padding: "0.25rem 0.75rem",
                      borderRadius: 9999,
                      backgroundColor: "rgba(255, 255, 255, 0.08)",
                      color: "rgba(255, 255, 255, 0.7)",
                    }}
                  >
                    {cat.scope}
                  </span>
                </div>
                <h3 className="text-h3" style={{ color: "#FFFFFF", marginBottom: "0.75rem" }}>
                  {cat.title}
                </h3>
                <p style={{ fontSize: "0.875rem", color: "rgba(255, 255, 255, 0.7)", lineHeight: "1.6" }}>
                  {cat.description}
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
            <Button href="/contact/" variant="gold">
              Propose Institutional Partnership
            </Button>
            <Button href="/about/" variant="outline">
              Learn About Our Governance
            </Button>
          </div>
        </PageContainer>
      </Section>

      <TravelMomentsGallery
        id="partner-destinations"
        theme="dark"
        eyebrow="DESTINATION PARTNERSHIPS"
        title="Hospitality & On-Ground"
        titleHighlight="Experiences"
        description="Real-world hotels, river cruises, and cultural venues delivered with our international partner network."
        moments={[TRAVEL_MOMENTS[2], TRAVEL_MOMENTS[1], TRAVEL_MOMENTS[5]]}
      />
    </PageTransition>
  );
}
