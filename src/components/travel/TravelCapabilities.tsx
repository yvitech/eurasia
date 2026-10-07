"use client";

import React from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SlideUp } from "@/components/animation/Reveal";
import { TRAVEL_DMC_DATA } from "@/data/travel";
import {
  Building,
  Car,
  Ticket,
  Briefcase,
  Bus,
  Languages,
  Train,
  Trophy,
  Crown,
} from "lucide-react";

const CAPABILITY_ICONS: Record<string, React.ElementType> = {
  "Hotels & Apartments": Building,
  "Private Transfers & Disposal Vehicles": Car,
  "Attraction Tickets & Sightseeing": Ticket,
  "Corporate Travel & Conferences": Briefcase,
  "Coach Hire & Groups": Bus,
  "Multilingual Guides & Restaurants": Languages,
  "Train Tickets & Cross-Border Rail": Train,
  "Sports & Event Tickets": Trophy,
  "Bespoke Services & VIP Itineraries": Crown,
};

export function TravelCapabilities() {
  return (
    <Section id="capabilities" theme="deepNavy" spacing="spacious">
      <PageContainer>
        <SectionHeading
          eyebrow="GROUND CAPABILITIES"
          eyebrowColor="teal"
          title="Turnkey Destination Logistics &"
          titleHighlight="Ground Handling."
          description="Every service tier is operated through direct contracting, audited transport partners, and verified local destination desks."
        />

        <div className="ea-travel-capabilities-grid">
          {TRAVEL_DMC_DATA.services.map((service, index) => {
            const IconComponent = CAPABILITY_ICONS[service.title] || Briefcase;
            return (
              <SlideUp key={service.title} delay={index * 0.05}>
                <div className="ea-travel-cap-card">
                  <div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
                      <span
                        style={{
                          fontSize: "0.625rem",
                          fontFamily: "var(--font-display)",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: "0.12em",
                          color: "var(--brand-teal-light)",
                        }}
                      >
                        {service.category}
                      </span>
                      <div
                        style={{
                          color: "rgba(255, 255, 255, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <IconComponent size={18} strokeWidth={1.75} />
                      </div>
                    </div>

                    <h4
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.125rem",
                        fontWeight: 700,
                        color: "#FFFFFF",
                        lineHeight: 1.25,
                        marginBottom: "0.75rem",
                      }}
                    >
                      {service.title}
                    </h4>

                    <p
                      style={{
                        fontSize: "0.8125rem",
                        color: "rgba(255, 255, 255, 0.72)",
                        lineHeight: 1.6,
                      }}
                    >
                      {service.description}
                    </p>
                  </div>

                  <div
                    style={{
                      borderTop: "1px solid rgba(255, 255, 255, 0.06)",
                      marginTop: "1.5rem",
                      paddingTop: "0.85rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span style={{ fontSize: "0.6875rem", color: "rgba(255, 255, 255, 0.5)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      Direct Contracting
                    </span>
                    <span style={{ fontSize: "0.6875rem", color: "var(--brand-gold)", fontWeight: 600 }}>
                      Verified DMC Tier
                    </span>
                  </div>
                </div>
              </SlideUp>
            );
          })}
        </div>
      </PageContainer>
    </Section>
  );
}
