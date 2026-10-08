"use client";

import React from "react";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SlideUp } from "@/components/animation/Reveal";
import { Plane, Users, Briefcase, Sparkles, ArrowRight } from "lucide-react";

const SOLUTIONS_DATA = [
  {
    num: "01",
    eyebrow: "PRIVATE AVIATION",
    title: "Private Jet Charter",
    description:
      "Discreet and flexible aviation solutions for executives, families, and private groups.",
    icon: Plane,
    accentColor: "var(--brand-gold)",
    accentGlow: "rgba(245, 166, 35, 0.2)",
    href: "/enquire/",
  },
  {
    num: "02",
    eyebrow: "LARGE PARTIES",
    title: "Group Charter",
    description:
      "Coordinated aircraft solutions for corporate groups, events, teams, and larger travel parties.",
    icon: Users,
    accentColor: "var(--brand-teal)",
    accentGlow: "rgba(7, 135, 154, 0.2)",
    href: "/enquire/",
  },
  {
    num: "03",
    eyebrow: "BUSINESS MOBILITY",
    title: "Corporate Travel",
    description:
      "Efficient charter solutions designed around business schedules, meetings, events, and international mobility.",
    icon: Briefcase,
    accentColor: "var(--brand-gold)",
    accentGlow: "rgba(245, 166, 35, 0.2)",
    href: "/enquire/",
  },
  {
    num: "04",
    eyebrow: "BESPOKE MISSIONS",
    title: "Specialist Travel",
    description:
      "Tailored aviation arrangements for complex itineraries, special events, and unique travel requirements.",
    icon: Sparkles,
    accentColor: "var(--brand-teal-light)",
    accentGlow: "rgba(12, 165, 189, 0.2)",
    href: "/enquire/",
  },
];

export function CharterSolutions() {
  return (
    <Section id="charter-solutions" theme="deepNavy" spacing="spacious">
      <PageContainer>
        <SectionHeading
          eyebrow="SERVICE PORTFOLIO"
          title="Charter Solutions."
          titleHighlight="Tailored to the Mission."
          description="Access a comprehensive spectrum of aircraft charter solutions engineered to meet exacting schedules and distinct travel profiles."
          align="center"
        />

        <SlideUp delay={0.1}>
          <div className="ea-charter-solutions-grid">
            {SOLUTIONS_DATA.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.num}
                  href={card.href}
                  className="ea-charter-solution-card group"
                  aria-label={`${card.title} - Enquire Now`}
                >
                  <div>
                    {/* Header: Icon & Number Badge */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: "1.75rem",
                      }}
                    >
                      <div
                        style={{
                          width: 52,
                          height: 52,
                          borderRadius: "14px",
                          backgroundColor: card.accentGlow,
                          border: `1px solid ${card.accentColor}`,
                          color: card.accentColor,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Icon size={24} />
                      </div>
                      <span
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "0.875rem",
                          fontWeight: 700,
                          color: "rgba(255, 255, 255, 0.4)",
                          letterSpacing: "0.08em",
                        }}
                      >
                        {card.num}
                      </span>
                    </div>

                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        color: card.accentColor,
                        textTransform: "uppercase",
                        display: "block",
                        marginBottom: "0.5rem",
                      }}
                    >
                      {card.eyebrow}
                    </span>

                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(1.35rem, 2vw, 1.65rem)",
                        fontWeight: 800,
                        color: "#FFFFFF",
                        letterSpacing: "-0.015em",
                        marginBottom: "0.85rem",
                      }}
                    >
                      {card.title}
                    </h3>

                    <p
                      style={{
                        fontSize: "0.9375rem",
                        color: "rgba(255, 255, 255, 0.75)",
                        lineHeight: "1.65",
                        margin: 0,
                      }}
                    >
                      {card.description}
                    </p>
                  </div>

                  {/* Footer Arrow Interaction */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      paddingTop: "1.5rem",
                      marginTop: "1.5rem",
                      borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "0.8125rem",
                        fontFamily: "var(--font-display)",
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        color: "rgba(255, 255, 255, 0.85)",
                        textTransform: "uppercase",
                      }}
                    >
                      Request Consultation
                    </span>
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                        backgroundColor: "rgba(255, 255, 255, 0.06)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: card.accentColor,
                        transition: "transform 250ms ease, background-color 250ms ease",
                      }}
                    >
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </SlideUp>
      </PageContainer>
    </Section>
  );
}
