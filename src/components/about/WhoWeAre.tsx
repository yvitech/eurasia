"use client";

import React from "react";
import Image from "next/image";
import { FadeIn, SlideUp } from "@/components/animation/Reveal";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { ShieldCheck, Globe, Users } from "lucide-react";

export function WhoWeAre() {
  return (
    <Section
      id="our-story"
      theme="dark"
      spacing="spacious"
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        background: "radial-gradient(ellipse 60% 50% at 10% 20%, rgba(7, 135, 154, 0.08) 0%, transparent 70%)",
        scrollMarginTop: "84px",
      }}
    >
      <PageContainer>
        <div className="ea-editorial-split" style={{ alignItems: "flex-start" }}>
          {/* LEFT COLUMN: Large Editorial Statement & Subtle Typographic Anchor */}
          <FadeIn>
            <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              <div>
                <span className="eyebrow" style={{ marginBottom: "1rem" }}>
                  WHO WE ARE
                </span>
                <h2
                  className="text-h2"
                  style={{
                    color: "#FFFFFF",
                    lineHeight: "1.2",
                    marginBottom: "1.5rem",
                    letterSpacing: "-0.02em",
                  }}
                >
                  A multi-disciplinary enterprise anchored in{" "}
                  <span className="text-gradient-teal">trust</span> and{" "}
                  <span className="text-gradient-gold">cross-border vision.</span>
                </h2>
              </div>

              {/* Subtle Typographic Anchor Line (Annual-Report Style, No Boxy Card) */}
              <div
                style={{
                  borderLeft: "2px solid var(--brand-teal)",
                  paddingLeft: "1.5rem",
                  marginTop: "0.5rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.6rem" }}>
                  <ShieldCheck size={18} style={{ color: "var(--brand-teal-light)" }} />
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: "0.875rem",
                      color: "#FFFFFF",
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                    }}
                  >
                    Institutional Reliability
                  </span>
                </div>
                <p
                  style={{
                    fontSize: "0.9375rem",
                    color: "rgba(255, 255, 255, 0.72)",
                    lineHeight: "1.65",
                    margin: 0,
                  }}
                >
                  Operating across strategic European and Asian gateways, Euro Asia Group
                  stewards high-touch engagements grounded in governance, verified partnerships,
                  and individualized execution.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* RIGHT COLUMN: Generous Editorial Narrative */}
          <SlideUp delay={0.12}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1.6rem",
                maxWidth: "65ch",
                paddingTop: "0.5rem",
              }}
            >
              <p
                className="text-body-lg"
                style={{
                  color: "rgba(255, 255, 255, 0.9)",
                  lineHeight: "1.8",
                  margin: 0,
                  fontWeight: 400,
                }}
              >
                Euro Asia Group stewards a diversified international portfolio uniting seasoned
                industry experience, operational rigor, and genuine human care. We operate with a
                fundamental conviction: that sustained international progress flourishes only when
                built around people, shared values, and enduring relationships.
              </p>

              <p
                style={{
                  fontSize: "0.9375rem",
                  color: "rgba(255, 255, 255, 0.74)",
                  lineHeight: "1.75",
                  margin: 0,
                }}
              >
                Our enterprise unites three complementary disciplines under one corporate ethos.
                In <strong>Travel & Tourism</strong>, our established Destination Management Company brings
                14+ years of industry excellence across corporate travel, MICE, and ground operations.
                In <strong>Education</strong>, we cultivate international academic linkages and student mobility
                frameworks. In <strong>Healthcare</strong>, we facilitate trusted pathways connecting patients
                and partners to premier medical and wellness ecosystems.
              </p>

              <p
                style={{
                  fontSize: "0.9375rem",
                  color: "rgba(255, 255, 255, 0.74)",
                  lineHeight: "1.75",
                  margin: 0,
                }}
              >
                Guided by an international outlook connecting European gateways and dynamic Asian hubs,
                we operate not as distant intermediaries, but as high-touch coordinators committed to
                service excellence, regulatory compliance, and enduring value for every community we touch.
              </p>

              {/* Editorial Highlights with Subtle Hairline Separator */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                  gap: "1.25rem",
                  paddingTop: "1.5rem",
                  borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                  <Users size={16} style={{ color: "var(--brand-teal-light)" }} />
                  <span style={{ fontSize: "0.8125rem", color: "rgba(255, 255, 255, 0.85)", fontWeight: 500 }}>
                    People-First Approach
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                  <Globe size={16} style={{ color: "var(--brand-gold)" }} />
                  <span style={{ fontSize: "0.8125rem", color: "rgba(255, 255, 255, 0.85)", fontWeight: 500 }}>
                    Cross-Border Fluency
                  </span>
                </div>
              </div>

              {/* Real Europe & Asia Travel Photography */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "1rem",
                  marginTop: "0.5rem",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "16 / 10",
                    borderRadius: "12px",
                    overflow: "hidden",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                  }}
                >
                  <Image
                    src="/images/experiences/amsterdam-canal-boats.jpg"
                    alt="Boat ride along sunny Amsterdam canal beside outdoor cafes"
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 320px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "16 / 10",
                    borderRadius: "12px",
                    overflow: "hidden",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                  }}
                >
                  <Image
                    src="/images/experiences/hoi-an-lanterns.jpg"
                    alt="Evening lantern boats on the river in Hoi An, Vietnam"
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 320px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
              </div>
            </div>
          </SlideUp>
        </div>
      </PageContainer>
    </Section>
  );
}
