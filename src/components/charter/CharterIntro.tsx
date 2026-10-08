"use client";

import React from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SlideUp, FadeIn } from "@/components/animation/Reveal";
import { Clock, Shield, SlidersHorizontal, UserCheck } from "lucide-react";

const INTRO_PILLARS = [
  {
    icon: Clock,
    title: "Complete Flexibility",
    description: "Depart on your timetable, select preferred airfields, and adjust routings dynamically.",
  },
  {
    icon: Shield,
    title: "Uncompromising Privacy",
    description: "Dedicated private terminals, discreet check-in, and confidential passenger manifests.",
  },
  {
    icon: SlidersHorizontal,
    title: "Tailored Convenience",
    description: "Bypass commercial hub congestion and arrive closer to your true destination.",
  },
  {
    icon: UserCheck,
    title: "Personalized Service",
    description: "Bespoke in-flight catering, customized cabin configurations, and direct flight coordination.",
  },
];

export function CharterIntro() {
  return (
    <Section id="charter-content" theme="dark" spacing="spacious">
      <PageContainer>
        <div style={{ maxWidth: "860px", margin: "0 auto", textAlign: "center" }}>
          <FadeIn>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.3rem 0.95rem",
                borderRadius: "var(--radius-pill)",
                backgroundColor: "rgba(245, 166, 35, 0.12)",
                border: "1px solid rgba(245, 166, 35, 0.3)",
                color: "var(--brand-gold)",
                fontSize: "0.75rem",
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                marginBottom: "1.25rem",
              }}
            >
              <span>CHARTER FLIGHTS</span>
            </div>
          </FadeIn>

          <SlideUp delay={0.1}>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2rem, 4vw, 3.25rem)",
                fontWeight: 800,
                lineHeight: 1.15,
                color: "#FFFFFF",
                letterSpacing: "-0.02em",
                marginBottom: "1.5rem",
              }}
            >
              Travel Without Compromise
            </h2>
          </SlideUp>

          <SlideUp delay={0.2}>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "clamp(1.05rem, 1.8vw, 1.25rem)",
                color: "rgba(255, 255, 255, 0.82)",
                lineHeight: 1.65,
                marginBottom: "2.5rem",
              }}
            >
              Euro Asia Group connects travelers, businesses, and specialist groups with tailored charter flight solutions designed around the journey rather than a fixed schedule.
            </p>
          </SlideUp>
        </div>

        {/* 4 Feature Pillars Grid */}
        <SlideUp delay={0.25}>
          <div className="ea-charter-pillars-grid">
            {INTRO_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="ea-charter-pillar-card">
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "12px",
                      backgroundColor: "rgba(7, 135, 154, 0.16)",
                      border: "1px solid rgba(7, 135, 154, 0.3)",
                      color: "var(--brand-teal-light)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "1.25rem",
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.1rem",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.875rem",
                      color: "rgba(255, 255, 255, 0.68)",
                      lineHeight: "1.55",
                      margin: 0,
                    }}
                  >
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </SlideUp>
      </PageContainer>
    </Section>
  );
}
