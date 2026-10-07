"use client";

import React from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SlideUp } from "@/components/animation/Reveal";

interface JourneyStep {
  step: string;
  title: string;
  summary: string;
}

const JOURNEY_STEPS: JourneyStep[] = [
  {
    step: "01",
    title: "UNDERSTAND",
    summary:
      "Deeply exploring partner goals, cultural requirements, and distinct logistical frameworks before recommending solutions.",
  },
  {
    step: "02",
    title: "CONNECT",
    summary:
      "Mobilizing vetted ground networks, regional desks, and specialized resources across European and Asian corridors.",
  },
  {
    step: "03",
    title: "DELIVER",
    summary:
      "Executing with operational precision, transparent communications, and unwavering adherence to governance standards.",
  },
  {
    step: "04",
    title: "SUPPORT",
    summary:
      "Providing dedicated on-the-ground coordination, proactive troubleshooting, and around-the-clock destination support.",
  },
  {
    step: "05",
    title: "GROW",
    summary:
      "Nurturing durable inter-continental partnerships that evolve into multi-year collaborations across our verticals.",
  },
];

export function ValueJourney() {
  return (
    <Section
      id="value-creation"
      theme="deepNavy"
      spacing="spacious"
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        background: "radial-gradient(ellipse 70% 50% at 50% 20%, rgba(7, 27, 92, 0.35) 0%, transparent 80%)",
      }}
    >
      <PageContainer>
        <SectionHeading
          eyebrow="HOW WE CREATE VALUE"
          title="A Conceptual Framework for"
          titleHighlight="Sustained Value."
          description="A brand framework guiding our client engagements and institutional partnerships from initial dialogue to long-term cross-border collaboration."
          align="center"
        />

        {/* 5 HORIZONTAL NODES (DESKTOP) / RESPONSIVE GRID */}
        <div style={{ position: "relative", width: "100%", marginTop: "1.5rem" }}>
          <div className="ea-journey-track">
            {JOURNEY_STEPS.map((item, idx) => (
              <SlideUp key={item.step} delay={0.12 * (idx + 1)}>
                <div className="ea-journey-node">
                  <div>
                    {/* Node Pin Marker */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        marginBottom: "1rem",
                      }}
                    >
                      <div
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: "50%",
                          backgroundColor: "rgba(245, 166, 35, 0.16)",
                          border: "2px solid var(--brand-gold)",
                          color: "var(--brand-gold)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "0.75rem",
                          fontFamily: "var(--font-display)",
                          fontWeight: 800,
                        }}
                      >
                        {item.step}
                      </div>
                      <span className="ea-journey-step" style={{ margin: 0 }}>
                        PHASE {item.step}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.1rem",
                        fontWeight: 700,
                        color: "#FFFFFF",
                        letterSpacing: "0.02em",
                        marginBottom: "0.75rem",
                      }}
                    >
                      {item.title}
                    </h3>

                    <p
                      style={{
                        fontSize: "0.8125rem",
                        color: "rgba(255, 255, 255, 0.72)",
                        lineHeight: "1.6",
                        margin: 0,
                      }}
                    >
                      {item.summary}
                    </p>
                  </div>
                </div>
              </SlideUp>
            ))}
          </div>
        </div>

        {/* Informative Disclaimer */}
        <p
          style={{
            textAlign: "center",
            fontSize: "0.75rem",
            color: "rgba(255, 255, 255, 0.4)",
            marginTop: "2.5rem",
            fontStyle: "italic",
          }}
        >
          * Conceptual engagement framework illustrating our brand philosophy across client relationships.
        </p>
      </PageContainer>
    </Section>
  );
}
