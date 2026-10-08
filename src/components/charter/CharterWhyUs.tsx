"use client";

import React from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SlideUp } from "@/components/animation/Reveal";

const VALUE_BLOCKS = [
  {
    num: "01",
    title: "Flexibility",
    description:
      "Choose travel schedules and routing around your requirements rather than fixed commercial timetables.",
  },
  {
    num: "02",
    title: "Privacy",
    description:
      "Enjoy a more private and controlled travel environment for personal and professional journeys.",
  },
  {
    num: "03",
    title: "Efficiency",
    description:
      "Reduce unnecessary connections, waiting times, and complex travel transitions.",
  },
  {
    num: "04",
    title: "Personalized Service",
    description:
      "Coordinate the journey around your destination, group, timing, and specific requirements.",
  },
];

export function CharterWhyUs() {
  return (
    <Section id="why-charter" theme="dark" spacing="spacious">
      <PageContainer>
        <SectionHeading
          eyebrow="VALUE PROPOSITION"
          title="Why Charter Flights?"
          description="A private aviation approach designed to align every aspect of air travel with your personal and professional objectives."
          align="center"
        />

        <SlideUp delay={0.1}>
          <div className="ea-charter-values-grid">
            {VALUE_BLOCKS.map((block) => (
              <div key={block.num} className="ea-charter-value-block">
                <span className="ea-charter-value-num">{block.num}</span>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    marginBottom: "0.75rem",
                  }}
                >
                  {block.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "rgba(255, 255, 255, 0.72)",
                    lineHeight: "1.6",
                    margin: 0,
                  }}
                >
                  {block.description}
                </p>
              </div>
            ))}
          </div>
        </SlideUp>
      </PageContainer>
    </Section>
  );
}
