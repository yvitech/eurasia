"use client";

import React from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SlideUp } from "@/components/animation/Reveal";
import { TRAVEL_DMC_DATA } from "@/data/travel";

export function TravelStats() {
  const stats = [
    {
      value: TRAVEL_DMC_DATA.experienceYears,
      label: "Years of Industry Leadership",
      description: "Dedicated destination operations and partner trust across Europe and Asia",
      accent: "gold",
    },
    {
      value: `${TRAVEL_DMC_DATA.keyHubs.length}`,
      label: "Strategic Operating Desks",
      description: "Direct presence in the Netherlands, Vietnam, Bali, Hyderabad, Japan, and South Korea",
      accent: "teal",
    },
    {
      value: "100%",
      label: "Bespoke Ground Execution",
      description: "Rigorous standards mapped directly to client aspirations and corporate mandates",
      accent: "gold",
    },
    {
      value: "24/7",
      label: "On-Ground Support Network",
      description: "Continuous real-time destination assistance and dispatch coordination",
      accent: "teal",
    },
  ];

  return (
    <Section id="travel-stats" theme="dark" spacing="compact">
      <PageContainer>
        <div className="ea-travel-stats-bar">
          {stats.map((stat, idx) => (
            <SlideUp key={stat.label} delay={idx * 0.1}>
              <div className="ea-travel-stat-item">
                <div
                  className={`ea-travel-stat-number ${
                    stat.accent === "gold" ? "text-gradient-gold" : "text-gradient-teal"
                  }`}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "0.875rem",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    letterSpacing: "0.02em",
                    marginBottom: "0.35rem",
                  }}
                >
                  {stat.label}
                </div>
                <p
                  style={{
                    fontSize: "0.75rem",
                    color: "rgba(255, 255, 255, 0.6)",
                    lineHeight: 1.5,
                    maxWidth: "220px",
                  }}
                >
                  {stat.description}
                </p>
              </div>
            </SlideUp>
          ))}
        </div>
      </PageContainer>
    </Section>
  );
}
