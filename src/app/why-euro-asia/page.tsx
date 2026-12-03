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
import { TRAVEL_DMC_DATA } from "@/data/travel";
import { ShieldCheck, Award, Zap, HeartHandshake, Sparkles, TrendingUp } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Why Euro Asia",
  description:
    "Institutional trust, responsiveness, and sustained excellence across Euro Asia Group business verticals.",
  path: "/why-euro-asia/",
});

export default function WhyEuroAsiaPage() {
  const iconList = [Award, ShieldCheck, HeartHandshake, Zap, Sparkles, TrendingUp];

  return (
    <PageTransition>
      {/* 1. Cinematic Hero */}
      <CinematicHero {...HEROES_DATA.whyEuroAsia} />

      {/* 2. Distinction Pillars */}
      <Section id="why-content" spacing="spacious" theme="gradient" className="pt-20 pb-24">
        <PageContainer>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.5rem",
              marginBottom: "3.5rem",
            }}
          >
            {TRAVEL_DMC_DATA.pillars.map((pillar, idx) => {
              const Icon = iconList[idx % iconList.length];
              return (
                <GlassCard key={pillar.title} variant="dark" interactive style={{ padding: "2rem" }}>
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
                      marginBottom: "1.25rem",
                    }}
                  >
                    <Icon size={22} />
                  </div>
                  <h3 className="text-h3" style={{ color: "#FFFFFF", marginBottom: "0.5rem" }}>
                    {pillar.title}
                  </h3>
                  <p style={{ fontSize: "0.875rem", color: "rgba(255, 255, 255, 0.7)", lineHeight: "1.6" }}>
                    {pillar.description}
                  </p>
                </GlassCard>
              );
            })}
          </div>

          <div
            className="ea-glass-card ea-glass-card--accent"
            style={{
              padding: "2.5rem 2rem",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1.5rem",
            }}
          >
            <div>
              <h3 className="text-h3" style={{ color: "#FFFFFF", marginBottom: "0.35rem" }}>
                Ready to Partner With Us?
              </h3>
              <p style={{ fontSize: "0.875rem", color: "rgba(255, 255, 255, 0.8)", margin: 0 }}>
                Connect directly with our group leadership and division directors.
              </p>
            </div>
            <Button href="/enquire/" variant="gold" size="md">
              Initiate Corporate Enquiry
            </Button>
          </div>
        </PageContainer>
      </Section>

      <TravelMomentsGallery
        id="why-travel-gallery"
        theme="dark"
        eyebrow="EXPERIENCE IN ACTION"
        title="Travel & Hospitality"
        titleHighlight="Captured Live"
        description="Real destinations, coastal escapes, and city adventures supported by our ground teams."
        moments={[TRAVEL_MOMENTS[0], TRAVEL_MOMENTS[4], TRAVEL_MOMENTS[3]]}
      />
    </PageTransition>
  );
}
