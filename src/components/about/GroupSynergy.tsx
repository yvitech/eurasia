"use client";

import React from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { FadeIn, SlideUp } from "@/components/animation/Reveal";
import { ShieldCheck, Award, Users, Sparkles, Clock, TrendingUp, Compass, GraduationCap, HeartPulse } from "lucide-react";

interface SharedPillar {
  name: string;
  commitment: string;
  icon: typeof ShieldCheck;
  accent: "gold" | "teal";
}

const SHARED_PILLARS: SharedPillar[] = [
  {
    name: "Trust",
    commitment: "Transparent governance, regulatory compliance, and verified institutional integrity across every border.",
    icon: ShieldCheck,
    accent: "teal",
  },
  {
    name: "Excellence",
    commitment: "Meticulous execution benchmarks and rigorous quality auditing applied to every itinerary, program, and care pathway.",
    icon: Award,
    accent: "gold",
  },
  {
    name: "Customer Focus",
    commitment: "Human-centric bespoke design ensuring travelers, institutions, and patients receive dedicated, empathetic attention.",
    icon: Users,
    accent: "gold",
  },
  {
    name: "Innovation",
    commitment: "Agile logistics coordination, contemporary operational workflows, and continuous cross-border adaptation.",
    icon: Sparkles,
    accent: "teal",
  },
  {
    name: "Responsiveness",
    commitment: "Rapid decision-making, direct executive communication, and round-the-clock ground support across time zones.",
    icon: Clock,
    accent: "gold",
  },
  {
    name: "Sustainable Growth",
    commitment: "Enduring inter-continental relationships that create lasting value for regional vendors, partners, and communities.",
    icon: TrendingUp,
    accent: "teal",
  },
];

export function GroupSynergy() {
  return (
    <Section
      id="group-synergy"
      theme="dark"
      spacing="spacious"
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        background: "radial-gradient(ellipse 70% 50% at 50% 30%, rgba(7, 135, 154, 0.08) 0%, transparent 70%)",
      }}
    >
      <PageContainer>
        <SectionHeading
          eyebrow="GROUP SYNERGY"
          title="Distinct Disciplines."
          titleHighlight="Unified by Shared Principles."
          description="While our businesses deliver specialized capabilities, all three converge on six unshakeable commitments of governance, safety, and client-first ethics."
          align="center"
        />

        <div style={{ maxWidth: "1060px", margin: "0 auto" }}>
          {/* 1. EDITORIAL CONVERGENCE BAR: THREE DISCIPLINES MEETING AT ONE STANDARD */}
          <FadeIn>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "center",
                gap: "1rem",
                marginBottom: "3rem",
                padding: "1rem 1.5rem",
                borderRadius: "var(--radius-pill)",
                backgroundColor: "rgba(255, 255, 255, 0.02)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                maxWidth: "780px",
                margin: "0 auto 3rem auto",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", color: "#FFFFFF" }}>
                <Compass size={16} style={{ color: "var(--brand-teal-light)" }} />
                <span>Travel & Tourism</span>
              </div>
              <span style={{ color: "rgba(255, 255, 255, 0.25)" }}>•</span>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", color: "#FFFFFF" }}>
                <GraduationCap size={16} style={{ color: "var(--brand-gold)" }} />
                <span>Education</span>
              </div>
              <span style={{ color: "rgba(255, 255, 255, 0.25)" }}>•</span>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", color: "#FFFFFF" }}>
                <HeartPulse size={16} style={{ color: "var(--brand-teal-light)" }} />
                <span>Healthcare</span>
              </div>
            </div>
          </FadeIn>

          {/* 2. THE SHARED FOUNDATION MATRIX: 6 CONVERGING COMMITMENTS */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {SHARED_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isGold = pillar.accent === "gold";
              const accentColor = isGold ? "var(--brand-gold)" : "var(--brand-teal-light)";

              return (
                <SlideUp key={pillar.name} delay={0.06 * (idx + 1)}>
                  <div
                    style={{
                      padding: "2rem",
                      borderRadius: "var(--radius-lg)",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      borderTop: `2px solid ${accentColor}`,
                      backgroundColor: "rgba(255, 255, 255, 0.02)",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxSizing: "border-box",
                      transition: "border-color 200ms ease, transform 200ms ease",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.75rem",
                          marginBottom: "0.85rem",
                        }}
                      >
                        <div
                          style={{
                            width: 38,
                            height: 38,
                            borderRadius: "10px",
                            backgroundColor: isGold
                              ? "rgba(245, 166, 35, 0.14)"
                              : "rgba(7, 135, 154, 0.18)",
                            color: accentColor,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Icon size={19} />
                        </div>

                        <h3
                          style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "1.2rem",
                            fontWeight: 700,
                            color: "#FFFFFF",
                            margin: 0,
                          }}
                        >
                          {pillar.name}
                        </h3>
                      </div>

                      <p
                        style={{
                          fontSize: "0.875rem",
                          color: "rgba(255, 255, 255, 0.74)",
                          lineHeight: "1.65",
                          margin: 0,
                        }}
                      >
                        {pillar.commitment}
                      </p>
                    </div>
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
