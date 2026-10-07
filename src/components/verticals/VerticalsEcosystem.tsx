"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { FadeIn, SlideUp } from "@/components/animation/Reveal";
import { Compass, GraduationCap, HeartPulse, ArrowRight, ShieldCheck } from "lucide-react";

interface EcosystemPortal {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  status: string;
  href: string;
  icon: typeof Compass;
  accent: "teal" | "gold";
  accentColor: string;
  accentGlow: string;
}

const ECOSYSTEM_PORTALS: EcosystemPortal[] = [
  {
    id: "travel",
    title: "Travel & Tourism",
    subtitle: "Destination Management Company (DMC)",
    role: "Full-service ground operations, bespoke leisure itineraries, corporate MICE, and 24/7 destination stewardship.",
    status: "14+ Years Active DMC",
    href: "/business-verticals/travel/",
    icon: Compass,
    accent: "teal",
    accentColor: "var(--brand-teal)",
    accentGlow: "rgba(7, 135, 154, 0.25)",
  },
  {
    id: "education",
    title: "Education",
    subtitle: "Global Learning & Academic Pathways",
    role: "International student mobility, cross-border academic linkages, and institutional collaboration frameworks.",
    status: "Foundation Division",
    href: "/business-verticals/education/",
    icon: GraduationCap,
    accent: "gold",
    accentColor: "var(--brand-gold)",
    accentGlow: "rgba(245, 166, 35, 0.25)",
  },
  {
    id: "healthcare",
    title: "Healthcare",
    subtitle: "Health Networks & Medical Facilitation",
    role: "Facilitating seamless connections to premier healthcare ecosystems, wellness retreats, and specialized consultations.",
    status: "Foundation Division",
    href: "/business-verticals/healthcare/",
    icon: HeartPulse,
    accent: "teal",
    accentColor: "var(--brand-teal-light)",
    accentGlow: "rgba(12, 165, 189, 0.25)",
  },
];

export function VerticalsEcosystem() {
  const [activePortal, setActivePortal] = useState<string>("travel");

  return (
    <Section
      id="verticals-ecosystem"
      theme="dark"
      spacing="spacious"
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        background: "radial-gradient(ellipse 80% 50% at 50% 20%, rgba(7, 27, 92, 0.4) 0%, transparent 80%)",
      }}
    >
      <PageContainer>
        <SectionHeading
          eyebrow="THE GROUP ECOSYSTEM"
          title="One Group."
          titleHighlight="Three Distinct Disciplines."
          description="Euro Asia Group serves as the unified institutional anchor, providing governance, global fluency, and sustained stewardship across three distinct disciplines."
          align="center"
        />

        {/* HORIZONTAL CONVERGENCE ECOSYSTEM ARCHITECTURE */}
        <div style={{ maxWidth: "1140px", margin: "0 auto" }}>
          {/* Central Corporate Anchor Bar */}
          <FadeIn>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                marginBottom: "2rem",
              }}
            >
              <div
                className="ea-glass-lvl3"
                style={{
                  padding: "1.75rem 3rem",
                  borderRadius: "var(--radius-xl)",
                  border: "1px solid rgba(245, 166, 35, 0.35)",
                  boxShadow: "0 20px 50px rgba(0, 0, 0, 0.5), 0 0 35px rgba(245, 166, 35, 0.12)",
                  maxWidth: "600px",
                  width: "100%",
                }}
              >
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    padding: "0.25rem 0.85rem",
                    borderRadius: "var(--radius-pill)",
                    backgroundColor: "rgba(245, 166, 35, 0.14)",
                    border: "1px solid rgba(245, 166, 35, 0.3)",
                    color: "var(--brand-gold)",
                    fontSize: "0.75rem",
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    marginBottom: "0.75rem",
                  }}
                >
                  <ShieldCheck size={14} />
                  <span>Corporate Governance Hub</span>
                </div>

                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.5rem, 2.8vw, 2rem)",
                    fontWeight: 800,
                    color: "#FFFFFF",
                    letterSpacing: "-0.02em",
                    marginBottom: "0.5rem",
                  }}
                >
                  EURO ASIA GROUP
                </h3>

                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "rgba(255, 255, 255, 0.76)",
                    lineHeight: "1.6",
                    margin: 0,
                  }}
                >
                  Connecting people, opportunities, and international experiences through excellence across global business verticals.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Dynamic SVG Energy Connector Bridge (Desktop) */}
          <div
            className="ea-desktop-only--block"
            style={{
              position: "relative",
              height: "65px",
              width: "100%",
              margin: "-0.5rem 0 1.25rem 0",
              zIndex: 1,
            }}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 1000 65"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ width: "100%", height: "100%" }}
            >
              <defs>
                <linearGradient id="orbitGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--brand-teal)" stopOpacity="0.6" />
                  <stop offset="50%" stopColor="var(--brand-gold)" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="var(--brand-teal)" stopOpacity="0.6" />
                </linearGradient>
              </defs>

              {/* Central drop stem */}
              <line x1="500" y1="0" x2="500" y2="30" stroke="var(--brand-gold)" strokeWidth="2" strokeDasharray="3 3" />

              {/* Horizontal bridge to nodes at 170, 500, 830 */}
              <path
                d="M170,65 L170,30 Q170,30 180,30 L820,30 Q830,30 830,30 L830,65"
                stroke="url(#orbitGradient)"
                strokeWidth="2"
                strokeDasharray="4 4"
              />

              {/* Center vertical down to Education */}
              <line x1="500" y1="30" x2="500" y2="65" stroke="var(--brand-gold)" strokeWidth="2" strokeDasharray="3 3" />

              {/* Glowing anchor dots */}
              <circle cx="500" cy="30" r="4.5" fill="var(--brand-gold)" />
              <circle cx="170" cy="65" r="4" fill="var(--brand-teal-light)" />
              <circle cx="500" cy="65" r="4" fill="var(--brand-gold)" />
              <circle cx="830" cy="65" r="4" fill="var(--brand-teal-light)" />
            </svg>
          </div>

          {/* Three Interactive Vertical Portals */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
              gap: "1.75rem",
              position: "relative",
              zIndex: 10,
            }}
          >
            {ECOSYSTEM_PORTALS.map((portal, index) => {
              const Icon = portal.icon;
              const isSelected = activePortal === portal.id;

              return (
                <SlideUp key={portal.id} delay={0.1 * (index + 1)}>
                  <div
                    onMouseEnter={() => setActivePortal(portal.id)}
                    className="ea-glass-lvl2"
                    style={{
                      padding: "2.25rem",
                      borderRadius: "var(--radius-xl)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      height: "100%",
                      boxSizing: "border-box",
                      position: "relative",
                      borderTop: `2px solid ${portal.accentColor}`,
                      borderColor: isSelected ? portal.accentColor : undefined,
                      transform: isSelected ? "translateY(-4px)" : "none",
                      boxShadow: isSelected
                        ? `0 16px 40px rgba(0, 0, 0, 0.45), 0 0 25px ${portal.accentGlow}`
                        : undefined,
                      transition: "all 250ms cubic-bezier(0.16, 1, 0.3, 1)",
                      cursor: "pointer",
                    }}
                  >
                    <div>
                      {/* Card Header: Icon & Badge */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          marginBottom: "1.25rem",
                        }}
                      >
                        <div
                          style={{
                            width: 48,
                            height: 48,
                            borderRadius: "14px",
                            backgroundColor: portal.accentGlow,
                            color: portal.accentColor,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Icon size={24} />
                        </div>

                        <span
                          className={`ea-bento-badge ${
                            portal.id === "travel" ? "ea-bento-badge--active" : ""
                          }`}
                        >
                          {portal.status}
                        </span>
                      </div>

                      {/* Title & Subtitle */}
                      <h3
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "1.35rem",
                          fontWeight: 700,
                          color: "#FFFFFF",
                          marginBottom: "0.35rem",
                        }}
                      >
                        {portal.title}
                      </h3>

                      <span
                        style={{
                          fontSize: "0.75rem",
                          textTransform: "uppercase",
                          letterSpacing: "0.08em",
                          color: portal.accentColor,
                          fontWeight: 700,
                          display: "block",
                          marginBottom: "1rem",
                        }}
                      >
                        {portal.subtitle}
                      </span>

                      <p
                        style={{
                          fontSize: "0.875rem",
                          color: "rgba(255, 255, 255, 0.76)",
                          lineHeight: "1.65",
                          marginBottom: "1.5rem",
                        }}
                      >
                        {portal.role}
                      </p>
                    </div>

                    <div
                      style={{
                        paddingTop: "1.25rem",
                        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                      }}
                    >
                      <Link
                        href={portal.href}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.5rem",
                          fontSize: "0.875rem",
                          fontFamily: "var(--font-display)",
                          fontWeight: 700,
                          color: portal.accentColor,
                          textDecoration: "none",
                        }}
                      >
                        <span>Explore {portal.title}</span>
                        <ArrowRight size={15} />
                      </Link>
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
