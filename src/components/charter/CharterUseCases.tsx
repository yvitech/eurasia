"use client";

import React from "react";
import Image from "next/image";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SlideUp } from "@/components/animation/Reveal";
import {
  Briefcase,
  Users,
  Heart,
  CalendarCheck,
  Trophy,
  Compass,
} from "lucide-react";

const USE_CASES = [
  {
    title: "Executive Travel",
    tagline: "C-SUITE & BOARD MISSIONS",
    description:
      "Rapid, discreet transport for board members, C-suite leaders, and critical confidential business engagements.",
    icon: Briefcase,
    image: "/images/charter/jet-cabin.jpg",
    accent: "var(--brand-gold)",
  },
  {
    title: "Corporate Groups",
    tagline: "DELEGATIONS & SUMMITS",
    description:
      "Coordinated aircraft solutions transporting company teams, project delegations, and cross-border specialists together.",
    icon: Users,
    image: "/images/charter/jet-tarmac.jpg",
    accent: "var(--brand-teal)",
  },
  {
    title: "Family & Private Travel",
    tagline: "BESPOKE LEISURE & PRIVACY",
    description:
      "Bespoke holiday flights offering dedicated space, complete privacy, pet-friendly arrangements, and custom schedules.",
    icon: Heart,
    accent: "var(--brand-gold)",
  },
  {
    title: "Events & Incentive Travel",
    tagline: "GLOBAL SUMMITS & RETREATS",
    description:
      "Dedicated air transport for major brand launches, executive retreats, global incentive summits, and private celebrations.",
    icon: CalendarCheck,
    accent: "var(--brand-teal-light)",
  },
  {
    title: "Sports & Specialist Groups",
    tagline: "ATHLETIC SQUADS & PRODUCTION",
    description:
      "Coordinated travel arrangements accommodating athletic teams, media crews, delicate equipment, and rigorous timelines.",
    icon: Trophy,
    accent: "var(--brand-gold)",
  },
  {
    title: "International Itineraries",
    tagline: "CROSS-BORDER CITY HOPS",
    description:
      "Complex multi-city flight arrangements minimizing transfers across international borders and regional commercial dead-zones.",
    icon: Compass,
    accent: "var(--brand-teal)",
  },
];

export function CharterUseCases() {
  return (
    <Section id="use-cases" theme="dark" spacing="spacious">
      <PageContainer>
        <SectionHeading
          eyebrow="TAILORED APPLICATIONS"
          title="Built Around Your Journey."
          description="Whatever the profile of your mission, our charter solutions adapt precisely to your operational and personal priorities."
          align="center"
        />

        <SlideUp delay={0.1}>
          <div className="ea-charter-usecases-grid">
            {USE_CASES.map((item) => {
              const Icon = item.icon;
              const hasImage = Boolean(item.image);

              return (
                <div key={item.title} className="ea-charter-usecase-card">
                  {hasImage && item.image && (
                    <div className="ea-charter-usecase-thumb">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        quality={75}
                        loading="lazy"
                        style={{ objectFit: "cover" }}
                      />
                      <div className="ea-charter-usecase-thumb-overlay" />
                    </div>
                  )}

                  <div className="ea-charter-usecase-body">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: "1rem",
                      }}
                    >
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: "10px",
                          backgroundColor: "rgba(255, 255, 255, 0.05)",
                          border: `1px solid ${item.accent}`,
                          color: item.accent,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Icon size={18} />
                      </div>
                      <span
                        style={{
                          fontSize: "0.6875rem",
                          fontFamily: "var(--font-display)",
                          fontWeight: 700,
                          letterSpacing: "0.12em",
                          color: item.accent,
                          textTransform: "uppercase",
                        }}
                      >
                        {item.tagline}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.2rem",
                        fontWeight: 700,
                        color: "#FFFFFF",
                        letterSpacing: "-0.01em",
                        marginBottom: "0.5rem",
                      }}
                    >
                      {item.title}
                    </h3>

                    <p
                      style={{
                        fontSize: "0.875rem",
                        color: "rgba(255, 255, 255, 0.72)",
                        lineHeight: "1.55",
                        margin: 0,
                      }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </SlideUp>
      </PageContainer>
    </Section>
  );
}
