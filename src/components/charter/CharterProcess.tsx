"use client";

import React from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SlideUp } from "@/components/animation/Reveal";
import { ArrowRight } from "lucide-react";

const STAGES = [
  {
    step: "01",
    title: "Share Your Requirements",
    description:
      "Tell us your destination, dates, group size, and travel requirements.",
  },
  {
    step: "02",
    title: "We Curate the Options",
    description:
      "Our team reviews the journey requirements and identifies suitable charter possibilities.",
  },
  {
    step: "03",
    title: "Plan the Journey",
    description:
      "Finalize the preferred itinerary, aircraft solution, and service requirements.",
  },
  {
    step: "04",
    title: "Travel With Confidence",
    description:
      "Your journey is coordinated around the agreed travel plan.",
  },
];

export function CharterProcess() {
  return (
    <Section id="how-it-works" theme="deepNavy" spacing="spacious">
      <PageContainer>
        <SectionHeading
          eyebrow="SEAMLESS COORDINATION"
          title="Your Journey, Simplified."
          description="From initial itinerary specification through to arrival, our charter coordination process delivers complete clarity at every stage."
          align="center"
        />

        <SlideUp delay={0.1}>
          <div className="ea-charter-process-track">
            {STAGES.map((stage, idx) => (
              <div key={stage.step} className="ea-charter-process-card">
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: "1rem",
                    }}
                  >
                    <span className="ea-charter-process-step">{stage.step}</span>
                    {idx < STAGES.length - 1 && (
                      <span
                        className="ea-desktop-only--inline"
                        style={{ color: "rgba(255, 255, 255, 0.2)" }}
                      >
                        <ArrowRight size={16} />
                      </span>
                    )}
                  </div>

                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.2rem",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {stage.title}
                  </h3>

                  <p
                    style={{
                      fontSize: "0.9rem",
                      color: "rgba(255, 255, 255, 0.72)",
                      lineHeight: "1.6",
                      margin: 0,
                    }}
                  >
                    {stage.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </SlideUp>
      </PageContainer>
    </Section>
  );
}
