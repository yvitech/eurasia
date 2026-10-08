"use client";

import React from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SlideUp, FadeIn } from "@/components/animation/Reveal";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Plane } from "lucide-react";

export function CharterClosingCTA() {
  return (
    <Section id="charter-cta" theme="deepNavy" spacing="spacious">
      <PageContainer>
        <div
          className="ea-travel-cta-box"
          style={{
            position: "relative",
            overflow: "hidden",
            borderRadius: "var(--radius-2xl, 24px)",
            padding: "4rem 2rem",
            textAlign: "center",
            background: "linear-gradient(180deg, rgba(8, 20, 56, 0.7) 0%, rgba(5, 8, 22, 0.95) 100%)",
            border: "1px solid rgba(245, 166, 35, 0.25)",
            boxShadow: "0 24px 64px rgba(0, 0, 0, 0.5), 0 0 30px rgba(245, 166, 35, 0.08)",
            transform: "translateZ(0)",
          }}
        >
          {/* Subtle Ambient CSS Dot Pattern */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
              opacity: 0.6,
              pointerEvents: "none",
              zIndex: 0,
            }}
            aria-hidden="true"
          />

          {/* Atmospheric Glow */}
          <div
            style={{
              position: "absolute",
              top: "0%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "480px",
              height: "240px",
              background: "radial-gradient(ellipse at center, rgba(245, 166, 35, 0.14) 0%, transparent 70%)",
              pointerEvents: "none",
              zIndex: 0,
            }}
            aria-hidden="true"
          />

          {/* Content */}
          <div style={{ position: "relative", zIndex: 1, maxWidth: "740px", margin: "0 auto" }}>
            <FadeIn>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.3rem 0.95rem",
                  borderRadius: "var(--radius-pill)",
                  backgroundColor: "rgba(245, 166, 35, 0.12)",
                  border: "1px solid rgba(245, 166, 35, 0.35)",
                  color: "var(--brand-gold)",
                  fontSize: "0.75rem",
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  marginBottom: "1.5rem",
                }}
              >
                <Plane size={14} />
                <span>EURO ASIA CHARTER FLIGHTS</span>
              </div>
            </FadeIn>

            <SlideUp delay={0.1}>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2rem, 4.2vw, 3.5rem)",
                  fontWeight: 800,
                  lineHeight: 1.15,
                  color: "#FFFFFF",
                  letterSpacing: "-0.025em",
                  textTransform: "uppercase",
                  marginBottom: "1.25rem",
                }}
              >
                Ready to Plan Your Journey?
              </h2>
            </SlideUp>

            <SlideUp delay={0.15}>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "clamp(1.05rem, 1.8vw, 1.2rem)",
                  color: "rgba(255, 255, 255, 0.8)",
                  lineHeight: "1.6",
                  marginBottom: "2.5rem",
                }}
              >
                Share your travel requirements with Euro Asia Group and explore a charter solution tailored to your journey.
              </p>
            </SlideUp>

            <SlideUp delay={0.2}>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "1rem",
                }}
              >
                <Button href="/enquire/" variant="gold" size="lg" icon={<ArrowRight size={16} />}>
                  Enquire About Charter Flights
                </Button>
                <Button href="/business-verticals/travel/" variant="outline" size="lg">
                  Explore Travel & Tourism
                </Button>
              </div>
            </SlideUp>
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}
