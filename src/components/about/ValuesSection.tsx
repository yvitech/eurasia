"use client";

import React, { useState } from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { FadeIn, SlideUp } from "@/components/animation/Reveal";
import {
  ShieldCheck,
  Award,
  Users,
  Sparkles,
  Clock,
  TrendingUp,
  type LucideIcon,
  ArrowRight,
} from "lucide-react";

interface ValueItem {
  id: string;
  number: string;
  name: string;
  tagline: string;
  description: string;
  behaviorNote: string;
  icon: LucideIcon;
  accent: "teal" | "gold";
}

const VALUES_DATA: ValueItem[] = [
  {
    id: "excellence",
    number: "01",
    name: "Excellence",
    tagline: "Uncompromising Quality",
    description:
      "We operate under rigorous standards where attention to detail is non-negotiable. Every itinerary, consultation, and institutional interaction is managed with precision.",
    behaviorNote: "Practiced through rigorous SLA tracking and verified operational quality benchmarks.",
    icon: Award,
    accent: "gold",
  },
  {
    id: "trust",
    number: "02",
    name: "Trust",
    tagline: "Institutional Integrity",
    description:
      "Dependable relationships built through transparent governance, regulatory adherence, and honoring our commitments across every border.",
    behaviorNote: "Demonstrated through transparent agreements, compliance auditing, and ethical stewardship.",
    icon: ShieldCheck,
    accent: "teal",
  },
  {
    id: "customer-focus",
    number: "03",
    name: "Customer Focus",
    tagline: "People at the Center",
    description:
      "Every solution is tailored around genuine human aspirations. We listen, adapt, and personalize our delivery to ensure every traveler, student, and partner feels understood.",
    behaviorNote: "Expressed through bespoke itinerary design and dedicated personal engagement desks.",
    icon: Users,
    accent: "gold",
  },
  {
    id: "innovation",
    number: "04",
    name: "Innovation",
    tagline: "Progressive Solutions",
    description:
      "Embracing agile operational coordination and contemporary logistics workflows to solve complex cross-border challenges with efficiency.",
    behaviorNote: "Implemented through automated ground logistics coordination and rapid response frameworks.",
    icon: Sparkles,
    accent: "teal",
  },
  {
    id: "responsiveness",
    number: "05",
    name: "Responsiveness",
    tagline: "Agile Execution",
    description:
      "Operating across time zones with rapid turnaround times, proactive coordination, and 24/7 destination stewardship when it matters most.",
    behaviorNote: "Supported by direct executive access and round-the-clock destination desks.",
    icon: Clock,
    accent: "gold",
  },
  {
    id: "sustainable-growth",
    number: "06",
    name: "Sustainable Growth",
    tagline: "Enduring Impact",
    description:
      "Fostering durable inter-continental relationships that create long-term social and commercial value for our partners and regional communities.",
    behaviorNote: "Measured by multi-year vendor alliances and enduring partner retention.",
    icon: TrendingUp,
    accent: "teal",
  },
];

export function ValuesSection() {
  const [activeId, setActiveId] = useState<string>("excellence");

  const activeValue =
    VALUES_DATA.find((val) => val.id === activeId) || VALUES_DATA[0];
  const ActiveIcon = activeValue.icon;
  const isGold = activeValue.accent === "gold";
  const accentColor = isGold ? "var(--brand-gold)" : "var(--brand-teal-light)";

  return (
    <Section
      id="values"
      theme="dark"
      spacing="spacious"
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        background: "radial-gradient(ellipse 70% 50% at 20% 70%, rgba(7, 135, 154, 0.08) 0%, transparent 70%)",
      }}
    >
      <PageContainer>
        <SectionHeading
          eyebrow="OUR VALUES"
          title="Behavioral Standards in"
          titleHighlight="Daily Action."
          description="While our philosophy outlines our mindset, our values define how our teams behave across every client consultation, destination, and partnership."
        />

        {/* INTERACTIVE VALUE EXPERIENCE: Large Active Value Showcase + Surrounding Selector */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "2.5rem",
          }}
          className="ea-editorial-split"
        >
          {/* LEFT: Large Active Value Showcase Card */}
          <FadeIn>
            <div
              className="ea-glass-lvl3"
              style={{
                padding: "clamp(2rem, 4vw, 3rem)",
                borderRadius: "var(--radius-xl)",
                border: `1px solid ${accentColor}`,
                boxShadow: `0 20px 50px rgba(0, 0, 0, 0.5), 0 0 30px ${isGold ? "rgba(245, 166, 35, 0.15)" : "rgba(7, 135, 154, 0.2)"}`,
                minHeight: "380px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                position: "relative",
                transition: "all 300ms cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "1.75rem",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(2.5rem, 4vw, 3.75rem)",
                      fontWeight: 800,
                      lineHeight: 1,
                      letterSpacing: "-0.04em",
                      color: accentColor,
                    }}
                  >
                    {activeValue.number}
                  </span>

                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: "14px",
                      backgroundColor: isGold
                        ? "rgba(245, 166, 35, 0.16)"
                        : "rgba(7, 135, 154, 0.2)",
                      color: accentColor,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: `1px solid ${accentColor}`,
                    }}
                  >
                    <ActiveIcon size={26} />
                  </div>
                </div>

                <span
                  style={{
                    fontSize: "0.8125rem",
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.14em",
                    color: accentColor,
                    display: "block",
                    marginBottom: "0.5rem",
                  }}
                >
                  {activeValue.tagline}
                </span>

                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.75rem, 2.5vw, 2.25rem)",
                    fontWeight: 800,
                    color: "#FFFFFF",
                    marginBottom: "1.25rem",
                  }}
                >
                  {activeValue.name}
                </h3>

                <p
                  style={{
                    fontSize: "1.05rem",
                    color: "rgba(255, 255, 255, 0.88)",
                    lineHeight: "1.7",
                    marginBottom: "1.5rem",
                  }}
                >
                  {activeValue.description}
                </p>
              </div>

              {/* Behavioral Action Note */}
              <div
                style={{
                  paddingTop: "1.25rem",
                  borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.6rem",
                  fontSize: "0.875rem",
                  color: "rgba(255, 255, 255, 0.65)",
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    backgroundColor: accentColor,
                    flexShrink: 0,
                  }}
                />
                <span>{activeValue.behaviorNote}</span>
              </div>
            </div>
          </FadeIn>

          {/* RIGHT: Surrounding Value Selector List (Interactive Hover/Click) */}
          <SlideUp delay={0.12}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.85rem",
              }}
            >
              {VALUES_DATA.map((val) => {
                const Icon = val.icon;
                const isSelected = activeId === val.id;
                const valAccent =
                  val.accent === "gold" ? "var(--brand-gold)" : "var(--brand-teal-light)";

                return (
                  <button
                    key={val.id}
                    type="button"
                    onClick={() => setActiveId(val.id)}
                    onMouseEnter={() => setActiveId(val.id)}
                    style={{
                      padding: "1.15rem 1.5rem",
                      borderRadius: "var(--radius-lg)",
                      border: isSelected
                        ? `1px solid ${valAccent}`
                        : "1px solid rgba(255, 255, 255, 0.08)",
                      backgroundColor: isSelected
                        ? "rgba(9, 17, 46, 0.85)"
                        : "rgba(255, 255, 255, 0.02)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      textAlign: "left",
                      cursor: "pointer",
                      transition: "all 200ms ease",
                      transform: isSelected ? "translateX(4px)" : "none",
                      boxShadow: isSelected ? "0 8px 24px rgba(0, 0, 0, 0.35)" : "none",
                      width: "100%",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                      <span
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "1.1rem",
                          fontWeight: 800,
                          color: isSelected ? valAccent : "rgba(255, 255, 255, 0.35)",
                          minWidth: "28px",
                        }}
                      >
                        {val.number}
                      </span>

                      <div>
                        <div
                          style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "1.05rem",
                            fontWeight: 700,
                            color: isSelected ? "#FFFFFF" : "rgba(255, 255, 255, 0.85)",
                          }}
                        >
                          {val.name}
                        </div>
                        <div
                          style={{
                            fontSize: "0.75rem",
                            color: isSelected ? valAccent : "rgba(255, 255, 255, 0.5)",
                            textTransform: "uppercase",
                            letterSpacing: "0.08em",
                            fontWeight: 600,
                          }}
                        >
                          {val.tagline}
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        color: isSelected ? valAccent : "rgba(255, 255, 255, 0.25)",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                      }}
                    >
                      <Icon size={18} />
                      <ArrowRight
                        size={14}
                        style={{
                          opacity: isSelected ? 1 : 0,
                          transform: isSelected ? "translateX(0)" : "translateX(-6px)",
                          transition: "all 200ms ease",
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </SlideUp>
        </div>
      </PageContainer>
    </Section>
  );
}
