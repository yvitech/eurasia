"use client";

import React from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { FadeIn, SlideUp } from "@/components/animation/Reveal";
import { Users, HeartHandshake, ShieldCheck, Sparkles, UserCheck } from "lucide-react";

const HUMAN_JOURNEY_STAGES = [
  {
    step: "01",
    label: "People",
    description: "Listening to individual aspirations, cultural contexts, and unique traveler or partner needs.",
    icon: Users,
    color: "var(--brand-teal-light)",
    isOutcome: false,
  },
  {
    step: "02",
    label: "Service",
    description: "Designing meticulous, tailored solutions executed with high responsiveness and professional care.",
    icon: Sparkles,
    color: "var(--brand-gold)",
    isOutcome: false,
  },
  {
    step: "03",
    label: "Trust",
    description: "Delivering consistently with institutional transparency, strict safety compliance, and ethics.",
    icon: ShieldCheck,
    color: "var(--brand-teal-light)",
    isOutcome: false,
  },
  {
    step: "04",
    label: "Experience",
    description: "Creating seamless cross-border encounters that inspire confidence and peace of mind.",
    icon: HeartHandshake,
    color: "var(--brand-gold)",
    isOutcome: false,
  },
  {
    step: "05",
    label: "Relationships",
    description: "Cultivating enduring mutual partnerships that span years and evolve across multiple disciplines.",
    icon: UserCheck,
    color: "var(--brand-gold)",
    isOutcome: true,
  },
];

export function PeopleFirst() {

  return (
    <Section
      id="people-first"
      theme="deepNavy"
      spacing="spacious"
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        background: "radial-gradient(ellipse 70% 50% at 50% 10%, rgba(7, 135, 154, 0.12) 0%, transparent 80%)",
      }}
    >
      <PageContainer>
        <SectionHeading
          eyebrow="PEOPLE + CUSTOMER FIRST"
          title="Human Relationships"
          titleHighlight="Precede Every Milestone."
          description="In an era of automated scale, Euro Asia Group maintains an unwavering dedication to personalized service, empathetic communication, and enduring human connections."
          align="center"
        />

        {/* Editorial Storytelling Intro */}
        <FadeIn>
          <div
            style={{
              maxWidth: "840px",
              margin: "0 auto 3.5rem auto",
              textAlign: "center",
            }}
          >
            <p
              className="text-body-lg"
              style={{
                color: "rgba(255, 255, 255, 0.88)",
                lineHeight: "1.75",
                margin: 0,
              }}
            >
              Behind every corporate itinerary, academic pathway, or healthcare coordination lies a
              real person with unique expectations. We reject one-size-fits-all formulas. Our teams
              take the time to understand nuanced requirements, bridging geographical and cultural
              distances with attentive, white-glove stewardship.
            </p>
          </div>
        </FadeIn>

        {/* 5-STAGE VISUAL PROGRESSION PIPELINE */}
        <div className="ea-process">
          <div className="ea-process__track">
            {HUMAN_JOURNEY_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isOutcome = stage.isOutcome;

              return (
                <SlideUp
                  key={stage.step}
                  delay={0.08 * (idx + 1)}
                  className="ea-process__item-wrapper"
                >
                  <div
                    className={`ea-process__card ${
                      isOutcome ? "ea-process__card--outcome" : ""
                    }`}
                  >
                    <div>
                      {/* Step Header */}
                      <div className="ea-process__header">
                        <span className="ea-process__step">
                          {isOutcome ? "OUTCOME" : `STEP ${stage.step}`}
                        </span>

                        <div
                          className="ea-process__node"
                          style={{ color: stage.color }}
                        >
                          <Icon size={19} />
                        </div>
                      </div>

                      <h3 className="ea-process__title">
                        {stage.label}
                      </h3>

                      <p className="ea-process__desc">
                        {stage.description}
                      </p>
                    </div>

                    {isOutcome && (
                      <div className="ea-process__badge">
                        Enduring Horizon
                      </div>
                    )}
                  </div>
                </SlideUp>
              );
            })}
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}
