import { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { PageTransition } from "@/components/animation/PageTransition";
import { GlobalPresenceHero } from "@/components/locations/GlobalPresenceHero";
import { GlobalNetworkCorridor } from "@/components/locations/GlobalNetworkCorridor";
import { LocationGrid } from "@/components/locations/LocationGrid";
import { Button } from "@/components/ui/Button";
import { SlideUp } from "@/components/animation/Reveal";
import { ArrowRight, Mail } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Global Presence | Euro Asia Group",
  description:
    "A connected operational network across strategic locations in Europe and Asia: Netherlands, Vietnam, Bali, Hyderabad, Japan, and South Korea.",
  path: "/global-presence/",
});

export default function GlobalPresencePage() {
  return (
    <PageTransition>
      {/* 1. HERO */}
      <GlobalPresenceHero />

      {/* 2. GLOBAL PRESENCE INTRO & 3. FOUR LOCATION MAP CARDS */}
      <Section id="locations-grid" spacing="spacious" theme="dark">
        <PageContainer>
          {/* Section Introduction */}
          <SectionHeading
            eyebrow="STRATEGIC FOOTPRINT"
            eyebrowColor="teal"
            title="Operational Offices &"
            titleHighlight="International Gateways."
            description="From Europe to Asia, Euro Asia Group operates through strategically positioned locations that connect our business verticals, partners and international operations."
          />

          {/* 4. GLOBAL NETWORK VISUAL (Europe -> Asia Operational Corridor) */}
          <GlobalNetworkCorridor />

          {/* Subheading for Location Cards */}
          <div style={{ marginBottom: "2rem" }}>
            <SlideUp delay={0.1}>
              <span className="eyebrow eyebrow-gold" style={{ marginBottom: "0.5rem" }}>
                INTERACTIVE ON-GROUND MAPS
              </span>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                  fontWeight: 700,
                  color: "#FFFFFF",
                  letterSpacing: "-0.01em",
                }}
              >
                Key Strategic Offices
              </h3>
            </SlideUp>
          </div>

          {/* 3. FOUR LOCATION MAP CARDS (2x2 Grid Desktop, 1 Column Mobile) */}
          <LocationGrid />

          {/* Bottom Action Card */}
          <SlideUp delay={0.3}>
            <div
              style={{
                marginTop: "4rem",
                padding: "2.5rem 2rem",
                borderRadius: "24px",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                backgroundColor: "rgba(9, 17, 46, 0.6)",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1.5rem",
              }}
            >
              <div>
                <h4
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    marginBottom: "0.35rem",
                  }}
                >
                  Direct Regional Inquiries &amp; Partnerships
                </h4>
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "rgba(255, 255, 255, 0.7)",
                    margin: 0,
                  }}
                >
                  Connect directly with our regional desks for commercial, institutional, or travel collaborations.
                </p>
              </div>

              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <Button href="/enquire/" variant="gold" icon={<ArrowRight size={16} />}>
                  Submit Inquiry
                </Button>
                <Button href="/contact/" variant="outline" icon={<Mail size={16} />}>
                  Contact Office
                </Button>
              </div>
            </div>
          </SlideUp>
        </PageContainer>
      </Section>
    </PageTransition>
  );
}
