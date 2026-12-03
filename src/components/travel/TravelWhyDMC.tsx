"use client";

import React from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SlideUp } from "@/components/animation/Reveal";

const WHY_PILLARS = [
  {
    num: "01",
    title: "Local Intelligence",
    description:
      "Direct operational desks across the Netherlands, Vietnam, Bali, Hyderabad, Japan, and South Korea eliminate intermediary markups and guarantee authentic local relationships.",
  },
  {
    num: "02",
    title: "End-to-End Coordination",
    description:
      "A dedicated single point of contact manages every touchpoint—from private airport fast-track and high-speed rail to hotel allotments and disposal fleets.",
  },
  {
    num: "03",
    title: "Bespoke Experiences",
    description:
      "White-glove concierge arrangements, private charters, and behind-the-scenes cultural entries tailored precisely to the traveler's pacing and preferences.",
  },
  {
    num: "04",
    title: "Corporate & Group Precision",
    description:
      "Audited coach fleets, seamless delegate assemblies, and plenary venue coordination backed by rigorous safety protocols and operational discretion.",
  },
  {
    num: "05",
    title: "International Perspective",
    description:
      "Over 14 years bridging European and Asian travel standards, backed by multilingual guides and responsive 24/7 destination support networks.",
  },
];

export function TravelWhyDMC() {
  return (
    <Section id="why-dmc" theme="dark" spacing="spacious">
      <PageContainer>
        <SectionHeading
          eyebrow="THE EURO ASIA ADVANTAGE"
          eyebrowColor="gold"
          title="Why Global Partners Choose"
          titleHighlight="Euro Asia Travel & Events DMC."
          description="Our destination handling model is engineered to provide travel designers, corporate planners, and discerning travelers complete confidence."
        />

        <div className="ea-travel-why-grid">
          {WHY_PILLARS.map((pillar, idx) => (
            <SlideUp key={pillar.num} delay={idx * 0.08}>
              <div className="ea-travel-why-col">
                <div className="ea-travel-why-num">{pillar.num}</div>
                <h4
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.15rem",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    lineHeight: 1.25,
                    marginBottom: "0.75rem",
                  }}
                >
                  {pillar.title}
                </h4>
                <p
                  style={{
                    fontSize: "0.8125rem",
                    color: "rgba(255, 255, 255, 0.7)",
                    lineHeight: 1.65,
                  }}
                >
                  {pillar.description}
                </p>
              </div>
            </SlideUp>
          ))}
        </div>
      </PageContainer>
    </Section>
  );
}
