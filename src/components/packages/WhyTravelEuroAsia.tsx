import React from "react";
import {
  Building2,
  Compass,
  Globe,
  Headphones,
  Map,
  ShieldCheck,
} from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SlideUp } from "@/components/animation/Reveal";

const PILLARS = [
  {
    icon: Compass,
    title: "Carefully Planned Journeys",
    description:
      "Structured multi-city itineraries balancing iconic sightseeing, rail and flight connections, and comfortable pacing.",
  },
  {
    icon: Globe,
    title: "International Travel Expertise",
    description:
      "Backed by over 14 years of Euro Asia destination management operations connecting Europe and Asia.",
  },
  {
    icon: ShieldCheck,
    title: "Professional Travel Assistance",
    description:
      "Coordinated airport transfers, documentation guidance, and clear pre-departure preparation.",
  },
  {
    icon: Building2,
    title: "Quality Accommodation",
    description:
      "Handpicked 3-star, 4-star, and resort properties positioned for convenience and comfort.",
  },
  {
    icon: Map,
    title: "Guided Experiences",
    description:
      "Licensed English-speaking guides, tour managers on fixed departures, and vetted local ground partners.",
  },
  {
    icon: Headphones,
    title: "Dedicated Customer Support",
    description:
      "Direct support from our desks in Hyderabad, Amsterdam, Hanoi, Bali, Tokyo, and Seoul.",
  },
];

export function WhyTravelEuroAsia() {
  return (
    <Section
      id="why-travel-euro-asia"
      theme="dark"
      spacing="spacious"
      style={{ borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}
    >
      <PageContainer>
        <SectionHeading
          eyebrow="OUR SERVICE STANDARD"
          eyebrowColor="gold"
          title="Why Travel With"
          titleHighlight="Euro Asia"
          description="Every holiday is delivered with the operational discipline and regional presence of an established international DMC."
        />

        <div className="ea-pkg-why-grid">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <SlideUp key={pillar.title} delay={Math.min(idx * 0.05, 0.25)}>
                <div className="ea-pkg-panel" style={{ height: "100%" }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "10px",
                      backgroundColor: "rgba(7, 135, 154, 0.16)",
                      border: "1px solid rgba(7, 135, 154, 0.3)",
                      color: "var(--brand-teal-light)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "1rem",
                    }}
                  >
                    <Icon size={20} />
                  </div>

                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.0625rem",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      marginBottom: "0.45rem",
                    }}
                  >
                    {pillar.title}
                  </h3>

                  <p
                    style={{
                      fontSize: "0.875rem",
                      color: "rgba(255, 255, 255, 0.72)",
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {pillar.description}
                  </p>
                </div>
              </SlideUp>
            );
          })}
        </div>
      </PageContainer>
    </Section>
  );
}
