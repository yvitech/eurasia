"use client";

import React from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SlideUp, FadeIn } from "@/components/animation/Reveal";

interface PrincipleItem {
  number: string;
  title: string;
  explanation: string;
  accent: "gold" | "teal";
}

const PHILOSOPHY_PRINCIPLES: PrincipleItem[] = [
  {
    number: "01",
    title: "Excellence",
    explanation:
      "Upholding rigorous operational benchmarks, meticulous itinerary coordination, and verified quality standards across every client touchpoint.",
    accent: "gold",
  },
  {
    number: "02",
    title: "Trust",
    explanation:
      "Cultivating dependable institutional relationships rooted in governance, regulatory compliance, and total transparency.",
    accent: "teal",
  },
  {
    number: "03",
    title: "Customer Focus",
    explanation:
      "Designing bespoke solutions centered entirely around human aspirations, responsive care, and tailored execution.",
    accent: "gold",
  },
  {
    number: "04",
    title: "Innovation",
    explanation:
      "Embracing agile operational coordination, modern logistics workflows, and forward-looking cross-border frameworks.",
    accent: "teal",
  },
  {
    number: "05",
    title: "Responsiveness",
    explanation:
      "Providing direct corporate communication channels, swift decision-making, and round-the-clock destination support.",
    accent: "gold",
  },
  {
    number: "06",
    title: "Sustainable Growth",
    explanation:
      "Fostering enduring inter-continental connections that generate sustained value for partners, institutions, and local communities.",
    accent: "teal",
  },
];

export function PhilosophyPrinciples() {
  return (
    <Section
      id="philosophy"
      theme="dark"
      spacing="spacious"
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        background: "radial-gradient(circle at 80% 30%, rgba(245, 166, 35, 0.06) 0%, transparent 60%)",
      }}
    >
      <PageContainer>
        <SectionHeading
          eyebrow="OUR PHILOSOPHY"
          title="Stewardship Built for"
          titleHighlight="Generational Value."
          description="We believe sustainable cross-border expansion requires uncompromising integrity, deep human empathy, and relentless operational discipline."
        />

        {/* Large Open Editorial Philosophy Statement (Thin Border, Generous Space) */}
        <FadeIn>
          <div
            style={{
              padding: "2.5rem 3rem",
              borderRadius: "var(--radius-xl)",
              marginBottom: "3.5rem",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderLeft: "4px solid var(--brand-gold)",
              background: "rgba(255, 255, 255, 0.02)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.2rem, 2.4vw, 1.65rem)",
                fontWeight: 600,
                color: "#FFFFFF",
                lineHeight: "1.5",
                margin: 0,
              }}
            >
              &ldquo;True international stewardship is measured by the consistency of our
              character across borders—delivering excellence with quiet confidence, treating every
              partner with genuine care, and sustaining trust through actions rather than claims.&rdquo;
            </p>
          </div>
        </FadeIn>

        {/* Asymmetrical Principles Composition (Open Editorial Blocks, No Generic Card Duplication) */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
          {/* Top Row: 2 Asymmetric Feature Principles */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "1.75rem",
            }}
          >
            {PHILOSOPHY_PRINCIPLES.slice(0, 2).map((item, idx) => (
              <SlideUp key={item.number} delay={0.08 * (idx + 1)}>
                <div
                  style={{
                    padding: "2.5rem",
                    borderRadius: "var(--radius-lg)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderTop: `2px solid ${item.accent === "gold" ? "var(--brand-gold)" : "var(--brand-teal)"}`,
                    background: "rgba(255, 255, 255, 0.025)",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxSizing: "border-box",
                    transition: "border-color 250ms ease, transform 250ms ease",
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "2.75rem",
                        fontWeight: 800,
                        color: item.accent === "gold" ? "var(--brand-gold)" : "var(--brand-teal-light)",
                        display: "block",
                        marginBottom: "0.85rem",
                        lineHeight: 1,
                        letterSpacing: "-0.03em",
                      }}
                    >
                      {item.number}
                    </span>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.4rem",
                        fontWeight: 700,
                        color: "#FFFFFF",
                        marginBottom: "0.85rem",
                      }}
                    >
                      {item.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.9375rem",
                        color: "rgba(255, 255, 255, 0.76)",
                        lineHeight: "1.7",
                        margin: 0,
                      }}
                    >
                      {item.explanation}
                    </p>
                  </div>
                </div>
              </SlideUp>
            ))}
          </div>

          {/* Bottom Row: 4 Asymmetric Principles (Thin Borders, Refined Typography) */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {PHILOSOPHY_PRINCIPLES.slice(2).map((item, idx) => (
              <SlideUp key={item.number} delay={0.06 * (idx + 1)}>
                <div
                  style={{
                    padding: "2rem",
                    borderRadius: "var(--radius-lg)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    background: "rgba(255, 255, 255, 0.015)",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxSizing: "border-box",
                    transition: "border-color 250ms ease, transform 250ms ease",
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.75rem",
                        fontWeight: 800,
                        color: item.accent === "gold" ? "var(--brand-gold)" : "var(--brand-teal-light)",
                        display: "block",
                        marginBottom: "0.6rem",
                        lineHeight: 1,
                        opacity: 0.85,
                      }}
                    >
                      {item.number}
                    </span>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.15rem",
                        fontWeight: 700,
                        color: "#FFFFFF",
                        marginBottom: "0.6rem",
                      }}
                    >
                      {item.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.875rem",
                        color: "rgba(255, 255, 255, 0.72)",
                        lineHeight: "1.65",
                        margin: 0,
                      }}
                    >
                      {item.explanation}
                    </p>
                  </div>
                </div>
              </SlideUp>
            ))}
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}
