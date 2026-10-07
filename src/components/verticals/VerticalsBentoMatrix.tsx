"use client";

import React from "react";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { BentoGrid, BentoCard } from "@/components/ui/Bento";
import { SlideUp } from "@/components/animation/Reveal";
import { Compass, GraduationCap, HeartPulse, ShieldCheck, ArrowRight, Globe } from "lucide-react";

export function VerticalsBentoMatrix() {
  return (
    <Section
      id="bento-matrix"
      theme="deepNavy"
      spacing="spacious"
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        background: "radial-gradient(ellipse 70% 50% at 80% 30%, rgba(245, 166, 35, 0.06) 0%, transparent 70%)",
      }}
    >
      <PageContainer>
        <SectionHeading
          eyebrow="CAPABILITY MATRIX"
          title="The Multi-Disciplinary"
          titleHighlight="Group Portfolio."
          description="A structured overview of how our specialized divisions deliver cross-border value under cohesive enterprise standards."
        />

        <BentoGrid>
          {/* Card 1 (Span 8): Travel DMC Flagship Feature */}
          <BentoCard span="8col" className="relative overflow-hidden">
            <SlideUp delay={0.08}>
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
                    <div
                      style={{
                        width: 46,
                        height: 46,
                        borderRadius: "12px",
                        backgroundColor: "rgba(7, 135, 154, 0.2)",
                        color: "var(--brand-teal-light)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Compass size={24} />
                    </div>
                    <span className="ea-bento-badge ea-bento-badge--active">14+ Years Active DMC</span>
                  </div>

                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: "var(--brand-teal-light)",
                      display: "block",
                      marginBottom: "0.35rem",
                    }}
                  >
                    Flagship Vertical
                  </span>

                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.5rem, 2.5vw, 1.85rem)",
                      fontWeight: 800,
                      color: "#FFFFFF",
                      marginBottom: "0.75rem",
                    }}
                  >
                    Destination Management & Ground Fleets
                  </h3>

                  <p
                    style={{
                      fontSize: "0.9375rem",
                      color: "rgba(255, 255, 255, 0.78)",
                      lineHeight: "1.65",
                      maxWidth: "640px",
                      marginBottom: "1.5rem",
                    }}
                  >
                    End-to-end ground handling across Europe and Asia. From corporate M.I.C.E. and
                    private disposal fleets to bespoke leisure itineraries and 24/7 destination support.
                  </p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem", marginBottom: "1.75rem" }}>
                    <div>
                      <div
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "2rem",
                          fontWeight: 800,
                          color: "var(--brand-gold)",
                          lineHeight: 1,
                        }}
                      >
                        14+
                      </div>
                      <div style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.6)", marginTop: "0.25rem" }}>
                        Years Industry Experience
                      </div>
                    </div>
                    <div style={{ width: "1px", height: "40px", backgroundColor: "rgba(255, 255, 255, 0.1)" }} />
                    <div>
                      <div
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "2rem",
                          fontWeight: 800,
                          color: "var(--brand-teal-light)",
                          lineHeight: 1,
                        }}
                      >
                        4
                      </div>
                      <div style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.6)", marginTop: "0.25rem" }}>
                        Key Regional Desks
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ paddingTop: "1rem", borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}>
                  <Link
                    href="/business-verticals/travel/"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      fontSize: "0.875rem",
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      color: "var(--brand-teal-light)",
                      textDecoration: "none",
                    }}
                  >
                    <span>View Travel Capabilities</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </SlideUp>
          </BentoCard>

          {/* Card 2 (Span 4): Education Growth Gateway */}
          <BentoCard span="4col">
            <SlideUp delay={0.12}>
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: "12px",
                        backgroundColor: "rgba(245, 166, 35, 0.16)",
                        color: "var(--brand-gold)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <GraduationCap size={22} />
                    </div>
                    <span className="ea-bento-badge">Academic Linkages</span>
                  </div>

                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.3rem",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Education Mobility
                  </h3>

                  <p
                    style={{
                      fontSize: "0.875rem",
                      color: "rgba(255, 255, 255, 0.72)",
                      lineHeight: "1.6",
                      marginBottom: "1.5rem",
                    }}
                  >
                    Pathways designed for international student exchange, cross-border academy
                    partnerships, and executive learning cohorts.
                  </p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1.5rem" }}>
                    <div style={{ fontSize: "0.78125rem", color: "rgba(255, 255, 255, 0.8)" }}>
                      • Academic Exchange Pathways
                    </div>
                    <div style={{ fontSize: "0.78125rem", color: "rgba(255, 255, 255, 0.8)" }}>
                      • Institutional Linkages
                    </div>
                    <div style={{ fontSize: "0.78125rem", color: "rgba(255, 255, 255, 0.8)" }}>
                      • Executive Development
                    </div>
                  </div>
                </div>

                <div style={{ paddingTop: "1rem", borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}>
                  <Link
                    href="/business-verticals/education/"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      fontSize: "0.875rem",
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      color: "var(--brand-gold)",
                      textDecoration: "none",
                    }}
                  >
                    <span>Explore Education</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </SlideUp>
          </BentoCard>

          {/* Card 3 (Span 4): Healthcare Facilitation */}
          <BentoCard span="4col">
            <SlideUp delay={0.16}>
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: "12px",
                        backgroundColor: "rgba(12, 165, 189, 0.16)",
                        color: "var(--brand-teal-light)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <HeartPulse size={22} />
                    </div>
                    <span className="ea-bento-badge">Medical Care</span>
                  </div>

                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.3rem",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Healthcare Networks
                  </h3>

                  <p
                    style={{
                      fontSize: "0.875rem",
                      color: "rgba(255, 255, 255, 0.72)",
                      lineHeight: "1.6",
                      marginBottom: "1.5rem",
                    }}
                  >
                    Trusted pathways connecting patients with world-class medical facilities,
                    specialized consultations, and peaceful wellness retreats.
                  </p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1.5rem" }}>
                    <div style={{ fontSize: "0.78125rem", color: "rgba(255, 255, 255, 0.8)" }}>
                      • Specialized Consultation Pathways
                    </div>
                    <div style={{ fontSize: "0.78125rem", color: "rgba(255, 255, 255, 0.8)" }}>
                      • Wellness & Recuperation
                    </div>
                    <div style={{ fontSize: "0.78125rem", color: "rgba(255, 255, 255, 0.8)" }}>
                      • Healthcare Network Collaboration
                    </div>
                  </div>
                </div>

                <div style={{ paddingTop: "1rem", borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}>
                  <Link
                    href="/business-verticals/healthcare/"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      fontSize: "0.875rem",
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      color: "var(--brand-teal-light)",
                      textDecoration: "none",
                    }}
                  >
                    <span>Explore Healthcare</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </SlideUp>
          </BentoCard>

          {/* Card 4 (Span 8): Group Institutional Governance */}
          <BentoCard span="8col">
            <SlideUp delay={0.2}>
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: "12px",
                        backgroundColor: "rgba(245, 166, 35, 0.16)",
                        color: "var(--brand-gold)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <ShieldCheck size={22} />
                    </div>
                    <span className="ea-bento-badge">Shared Governance</span>
                  </div>

                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: "var(--brand-gold)",
                      display: "block",
                      marginBottom: "0.35rem",
                    }}
                  >
                    Unified Institutional Standards
                  </span>

                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.5rem, 2.5vw, 1.85rem)",
                      fontWeight: 800,
                      color: "#FFFFFF",
                      marginBottom: "0.75rem",
                    }}
                  >
                    One Corporate Standard. Dual-Continental Fluency.
                  </h3>

                  <p
                    style={{
                      fontSize: "0.9375rem",
                      color: "rgba(255, 255, 255, 0.78)",
                      lineHeight: "1.65",
                      maxWidth: "660px",
                      marginBottom: "1.5rem",
                    }}
                  >
                    Every engagement across all three verticals is governed by strict compliance,
                    transparent operations, vetted regional vendor alliances, and 24/7 dedicated support.
                  </p>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8125rem", color: "rgba(255, 255, 255, 0.85)" }}>
                      <Globe size={15} style={{ color: "var(--brand-teal-light)" }} />
                      <span>Asia & Europe Desks</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8125rem", color: "rgba(255, 255, 255, 0.85)" }}>
                      <ShieldCheck size={15} style={{ color: "var(--brand-gold)" }} />
                      <span>Governance & Compliance</span>
                    </div>
                  </div>
                </div>

                <div style={{ paddingTop: "1rem", borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}>
                  <Link
                    href="/about/"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      fontSize: "0.875rem",
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      color: "var(--brand-gold)",
                      textDecoration: "none",
                    }}
                  >
                    <span>Read About Our Philosophy</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </SlideUp>
          </BentoCard>
        </BentoGrid>
      </PageContainer>
    </Section>
  );
}
