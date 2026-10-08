"use client";

import React from "react";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { FadeIn, SlideUp } from "@/components/animation/Reveal";
import { Compass, GraduationCap, HeartPulse, Plane, ArrowRight, ShieldCheck } from "lucide-react";
import { BUSINESS_VERTICALS } from "@/data/verticals";

export function EcosystemDiagram() {
  const iconMap = {
    Compass,
    GraduationCap,
    HeartPulse,
    Plane,
  };

  return (
    <Section
      id="ecosystem"
      theme="deepNavy"
      spacing="spacious"
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        background: "radial-gradient(ellipse 70% 50% at 50% 15%, rgba(7, 27, 92, 0.45) 0%, transparent 80%)",
      }}
    >
      <PageContainer>
        <SectionHeading
          eyebrow="THE EURO ASIA ECOSYSTEM"
          title="One Corporate Foundation."
          titleHighlight="Three Strategic Verticals."
          description="Euro Asia Group serves as the unified institutional anchor, providing governance, global fluency, and sustained stewardship across three distinct disciplines."
          align="center"
        />

        {/* ECOSYSTEM VISUAL COMPOSITION */}
        <div style={{ maxWidth: "1140px", margin: "0 auto", position: "relative" }}>
          {/* 1. DOMINANT CENTRAL PARENT NODE (EURO ASIA GROUP) */}
          <FadeIn>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginBottom: "1.75rem",
                position: "relative",
                zIndex: 10,
              }}
            >
              <div
                className="ea-glass-lvl3"
                style={{
                  padding: "2rem 3rem",
                  borderRadius: "var(--radius-xl)",
                  border: "1px solid rgba(245, 166, 35, 0.45)",
                  boxShadow: "0 24px 60px rgba(0, 0, 0, 0.55), 0 0 40px rgba(245, 166, 35, 0.16)",
                  textAlign: "center",
                  maxWidth: "540px",
                  width: "100%",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Subtle top highlight */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "20%",
                    right: "20%",
                    height: "1px",
                    background: "linear-gradient(90deg, transparent, var(--brand-gold), transparent)",
                  }}
                  aria-hidden="true"
                />

                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    padding: "0.25rem 0.85rem",
                    borderRadius: "var(--radius-pill)",
                    backgroundColor: "rgba(245, 166, 35, 0.14)",
                    border: "1px solid rgba(245, 166, 35, 0.35)",
                    color: "var(--brand-gold)",
                    fontSize: "0.75rem",
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    marginBottom: "0.85rem",
                  }}
                >
                  <ShieldCheck size={14} />
                  <span>Central Corporate Anchor</span>
                </div>

                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.5rem, 2.6vw, 2rem)",
                    fontWeight: 800,
                    color: "#FFFFFF",
                    letterSpacing: "-0.015em",
                    marginBottom: "0.5rem",
                  }}
                >
                  EURO ASIA GROUP
                </h3>

                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "rgba(255, 255, 255, 0.75)",
                    margin: 0,
                    lineHeight: "1.6",
                  }}
                >
                  Institutional stewardship, shared compliance standards & international gateway management.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* 2. SVG CONNECTING GEOMETRY (DESKTOP) */}
          <div
            className="ea-desktop-only--block"
            style={{
              position: "relative",
              height: "75px",
              width: "100%",
              margin: "-1rem 0 1.25rem 0",
              zIndex: 1,
            }}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 1000 75"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ width: "100%", height: "100%" }}
            >
              <defs>
                <linearGradient id="ecoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--brand-teal)" stopOpacity="0.5" />
                  <stop offset="50%" stopColor="var(--brand-gold)" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="var(--brand-teal)" stopOpacity="0.5" />
                </linearGradient>
              </defs>

              {/* Central vertical stem */}
              <line x1="500" y1="0" x2="500" y2="35" stroke="var(--brand-gold)" strokeWidth="2" strokeDasharray="3 3" />

              {/* Horizontal branch line */}
              <path
                d="M170,75 L170,35 Q170,35 180,35 L820,35 Q830,35 830,35 L830,75"
                stroke="url(#ecoGradient)"
                strokeWidth="2"
                strokeDasharray="4 4"
              />

              {/* Middle branch straight down to education */}
              <line x1="500" y1="35" x2="500" y2="75" stroke="var(--brand-gold)" strokeWidth="2" strokeDasharray="3 3" />

              {/* Connection points */}
              <circle cx="500" cy="35" r="4.5" fill="var(--brand-gold)" />
              <circle cx="170" cy="75" r="4" fill="var(--brand-teal-light)" />
              <circle cx="500" cy="75" r="4" fill="var(--brand-gold)" />
              <circle cx="830" cy="75" r="4" fill="var(--brand-teal-light)" />
            </svg>
          </div>

          {/* 3. THREE BALANCED VERTICAL NODES */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
              gap: "1.75rem",
              position: "relative",
              zIndex: 10,
            }}
          >
            {BUSINESS_VERTICALS.map((vertical, index) => {
              const Icon = iconMap[vertical.iconName] || Compass;
              const isVerified = vertical.verifiedStatus === "active";

              return (
                <SlideUp key={vertical.id} delay={0.1 * (index + 1)}>
                  <div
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
                      borderTop: `2px solid ${vertical.accentColor}`,
                      transition: "transform 250ms ease, box-shadow 250ms ease, border-color 250ms ease",
                    }}
                  >
                    <div>
                      {/* Node Header */}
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
                            backgroundColor: vertical.accentGlow,
                            color: vertical.accentColor,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Icon size={24} />
                        </div>
                        <span
                          className={`ea-bento-badge ${
                            isVerified ? "ea-bento-badge--active" : ""
                          }`}
                        >
                          {isVerified ? "14+ Yrs Active DMC" : "Foundation Division"}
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
                        {vertical.title}
                      </h3>
                      <span
                        style={{
                          fontSize: "0.75rem",
                          textTransform: "uppercase",
                          letterSpacing: "0.08em",
                          color: vertical.accentColor,
                          fontWeight: 700,
                          display: "block",
                          marginBottom: "1rem",
                        }}
                      >
                        {vertical.subtitle}
                      </span>

                      {/* Positioning Narrative */}
                      <p
                        style={{
                          fontSize: "0.875rem",
                          color: "rgba(255, 255, 255, 0.75)",
                          lineHeight: "1.65",
                          marginBottom: "1.5rem",
                        }}
                      >
                        {vertical.highlightSummary}
                      </p>

                      {/* Capabilities pills */}
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "0.5rem",
                          marginBottom: "1.75rem",
                          paddingTop: "1rem",
                          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                        }}
                      >
                        {vertical.capabilities.slice(0, 3).map((cap) => (
                          <div
                            key={cap}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "0.5rem",
                              fontSize: "0.8125rem",
                              color: "rgba(255, 255, 255, 0.8)",
                            }}
                          >
                            <span
                              style={{
                                width: 5,
                                height: 5,
                                borderRadius: "50%",
                                backgroundColor: vertical.accentColor,
                              }}
                            />
                            <span>{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Explore Link */}
                    <div
                      style={{
                        paddingTop: "1.25rem",
                        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                      }}
                    >
                      <Link
                        href={vertical.href}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.5rem",
                          fontSize: "0.875rem",
                          fontFamily: "var(--font-display)",
                          fontWeight: 700,
                          color: vertical.accentColor,
                          textDecoration: "none",
                          transition: "gap 200ms ease",
                        }}
                      >
                        <span>Explore {vertical.title}</span>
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
