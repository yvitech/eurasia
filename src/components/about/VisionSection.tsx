"use client";

import React from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { FadeIn, SlideUp } from "@/components/animation/Reveal";
import { Compass, GraduationCap, HeartPulse } from "lucide-react";

export function VisionSection() {
  return (
    <Section
      id="vision"
      theme="gradient"
      spacing="spacious"
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        position: "relative",
        background: "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(7, 27, 92, 0.6) 0%, #050816 85%)",
      }}
    >
      {/* Thematic Ambient Glow Orbs */}
      <div
        className="ea-glow-orb-teal"
        style={{ top: "15%", left: "10%", opacity: 0.28 }}
        aria-hidden="true"
      />
      <div
        className="ea-glow-orb-gold"
        style={{ bottom: "10%", right: "10%", opacity: 0.22 }}
        aria-hidden="true"
      />

      <PageContainer>
        <div style={{ maxWidth: "940px", margin: "0 auto", position: "relative", zIndex: 10 }}>
          {/* Eyebrow & Dominant Vision Statement (Emotional Pause) */}
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <span className="eyebrow eyebrow-gold" style={{ marginBottom: "1.25rem" }}>
                OUR VISION
              </span>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2rem, 4vw, 3.25rem)",
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: "1.18",
                  letterSpacing: "-0.025em",
                  maxWidth: "840px",
                  margin: "0 auto",
                }}
              >
                Bridging continents, cultures, and enterprises through{" "}
                <span className="text-gradient-teal">trusted global pathways.</span>
              </h2>
            </div>
          </FadeIn>

          {/* Subtle Glass Panel with Supporting Core Pillars */}
          <SlideUp delay={0.12}>
            <div
              className="ea-glass-lvl3"
              style={{
                padding: "clamp(2rem, 4.5vw, 3.5rem)",
                borderRadius: "var(--radius-xl)",
                textAlign: "center",
                border: "1px solid rgba(255, 255, 255, 0.16)",
                boxShadow: "0 24px 60px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
                  fontWeight: 500,
                  color: "rgba(255, 255, 255, 0.9)",
                  lineHeight: "1.65",
                  maxWidth: "760px",
                  margin: "0 auto 2.5rem auto",
                }}
              >
                We envision an internationally connected future where global mobility is seamless,
                academic exchange is borderless, and healthcare facilitation is transparent and
                human-centered.
              </p>

              {/* Three Secondary Supporting Dimensions */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "1.75rem",
                  paddingTop: "2rem",
                  borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem" }}>
                  <Compass size={20} style={{ color: "var(--brand-teal-light)", marginBottom: "0.25rem" }} />
                  <span style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#FFFFFF" }}>
                    Seamless Mobility
                  </span>
                  <p style={{ fontSize: "0.78125rem", color: "rgba(255, 255, 255, 0.65)", margin: 0, lineHeight: 1.5 }}>
                    Enriching journeys across Asian and European destinations.
                  </p>
                </div>

                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem" }}>
                  <GraduationCap size={20} style={{ color: "var(--brand-gold)", marginBottom: "0.25rem" }} />
                  <span style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#FFFFFF" }}>
                    Borderless Learning
                  </span>
                  <p style={{ fontSize: "0.78125rem", color: "rgba(255, 255, 255, 0.65)", margin: 0, lineHeight: 1.5 }}>
                    Cross-border linkages opening doors to academic discovery.
                  </p>
                </div>

                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem" }}>
                  <HeartPulse size={20} style={{ color: "var(--brand-teal-light)", marginBottom: "0.25rem" }} />
                  <span style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#FFFFFF" }}>
                    Compassionate Care
                  </span>
                  <p style={{ fontSize: "0.78125rem", color: "rgba(255, 255, 255, 0.65)", margin: 0, lineHeight: 1.5 }}>
                    Empowering patients with trusted medical ecosystems.
                  </p>
                </div>
              </div>
            </div>
          </SlideUp>
        </div>
      </PageContainer>
    </Section>
  );
}
