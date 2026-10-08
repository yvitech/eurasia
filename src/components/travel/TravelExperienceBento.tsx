"use client";

import React from "react";
import Image from "next/image";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SlideUp } from "@/components/animation/Reveal";
import { Compass, Building2, Globe2, Users } from "lucide-react";

export function TravelExperienceBento() {
  return (
    <Section id="experiences" theme="deepNavy" spacing="spacious">
      <PageContainer>
        <SectionHeading
          eyebrow="EXPERIENCE SPECTRUM"
          eyebrowColor="teal"
          title="Tailored Across Every"
          titleHighlight="Travel Dimension."
          description="From private leisure escapes to high-capacity corporate assemblies, our ground divisions engineer every detail to world-class standards."
        />

        <div className="ea-travel-bento">
          {/* Card 1: 8 cols - Bespoke Leisure & VIP Itineraries */}
          <SlideUp
            delay={0.1}
            className="ea-travel-bento__card ea-travel-bento__card--span-8"
          >
            <div className="ea-travel-bento__img-wrap">
              <Image
                src="/images/locations/ruslan-bardash-8MhejqEghLk-unsplash.jpg"
                alt="Bespoke leisure waterway journey beneath karst mountains"
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="ea-travel-bento__img"
                style={{ objectPosition: "center 55%" }}
              />
            </div>
            <div className="ea-travel-bento__card-overlay" />
            <div className="ea-travel-bento__card-content">
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span className="ea-travel-pill ea-travel-pill--gold">
                  <Compass size={13} />
                  Bespoke Leisure
                </span>
                <span style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.6)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  White-Glove Tier
                </span>
              </div>

              <div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.4rem, 2.2vw, 1.85rem)",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    marginBottom: "0.5rem",
                  }}
                >
                  Bespoke Leisure &amp; VIP Itineraries
                </h3>
                <p
                  style={{
                    fontSize: "0.9375rem",
                    color: "rgba(255, 255, 255, 0.8)",
                    lineHeight: 1.6,
                    maxWidth: "580px",
                    marginBottom: "1rem",
                  }}
                >
                  Private charters, secluded waterfront villas, and behind-the-scenes cultural access.
                  Every itinerary is mapped to individual rhythm and preferences, supported by 24/7 dedicated concierges.
                </p>
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  <span className="ea-travel-pill" style={{ fontSize: "0.625rem" }}>Private Charters</span>
                  <span className="ea-travel-pill" style={{ fontSize: "0.625rem" }}>Curated Dining</span>
                  <span className="ea-travel-pill" style={{ fontSize: "0.625rem" }}>VIP Fast-Track</span>
                </div>
              </div>
            </div>
          </SlideUp>

          {/* Card 2: 4 cols - Corporate Travel & Conferences */}
          <SlideUp
            delay={0.18}
            className="ea-travel-bento__card ea-travel-bento__card--span-4"
          >
            <div className="ea-travel-bento__img-wrap">
              <Image
                src="/images/locations/marcin-nowak-iXqTqC-f6jI-unsplash.jpg"
                alt="Westminster Bridge and Big Ben, London corporate destination"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="ea-travel-bento__img"
                style={{ objectPosition: "center 35%" }}
              />
            </div>
            <div className="ea-travel-bento__card-overlay" />
            <div className="ea-travel-bento__card-content">
              <span className="ea-travel-pill ea-travel-pill--teal">
                <Building2 size={13} />
                Corporate &amp; MICE
              </span>

              <div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.35rem",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    marginBottom: "0.5rem",
                  }}
                >
                  Corporate Travel &amp; Conferences
                </h3>
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "rgba(255, 255, 255, 0.78)",
                    lineHeight: 1.55,
                    marginBottom: "1rem",
                  }}
                >
                  Turnkey delegate logistics, plenary venue coordination, executive MPV disposal fleets, and guaranteed accommodation blocks.
                </p>
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  <span className="ea-travel-pill" style={{ fontSize: "0.625rem" }}>Delegate Logistics</span>
                  <span className="ea-travel-pill" style={{ fontSize: "0.625rem" }}>Executive Fleets</span>
                </div>
              </div>
            </div>
          </SlideUp>

          {/* Card 3: 4 cols - Destination Management & Ground Handling */}
          <SlideUp
            delay={0.22}
            className="ea-travel-bento__card ea-travel-bento__card--span-4"
          >
            <div className="ea-travel-bento__img-wrap">
              <Image
                src="/images/locations/alec-favale-Bi_5VsaOLnI-unsplash.jpg"
                alt="Bali coastal cliff destination management"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="ea-travel-bento__img"
                style={{ objectPosition: "center 45%" }}
              />
            </div>
            <div className="ea-travel-bento__card-overlay" />
            <div className="ea-travel-bento__card-content">
              <span className="ea-travel-pill ea-travel-pill--teal">
                <Globe2 size={13} />
                Direct DMC Infrastructure
              </span>

              <div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.35rem",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    marginBottom: "0.5rem",
                  }}
                >
                  Ground Handling &amp; Local Intelligence
                </h3>
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "rgba(255, 255, 255, 0.78)",
                    lineHeight: 1.55,
                    marginBottom: "1rem",
                  }}
                >
                  Regional offices in Vietnam, Bali, the Netherlands, and Hyderabad ensure direct contracting without third-party markups.
                </p>
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  <span className="ea-travel-pill" style={{ fontSize: "0.625rem" }}>Direct Contracting</span>
                  <span className="ea-travel-pill" style={{ fontSize: "0.625rem" }}>Licensed Guides</span>
                </div>
              </div>
            </div>
          </SlideUp>

          {/* Card 4: 8 cols - Group Journeys, Rail & Event Operations */}
          <SlideUp
            delay={0.28}
            className="ea-travel-bento__card ea-travel-bento__card--span-8"
          >
            <div className="ea-travel-bento__img-wrap">
              <Image
                src="/images/locations/sebastian-pena-lambarri-U_i6h9Y50wQ-unsplash.jpg"
                alt="Ulun Danu Lake Bratan water temple, group and cultural journeys"
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="ea-travel-bento__img"
                style={{ objectPosition: "center 60%" }}
              />
            </div>
            <div className="ea-travel-bento__card-overlay" />
            <div className="ea-travel-bento__card-content">
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span className="ea-travel-pill ea-travel-pill--gold">
                  <Users size={13} />
                  Turnkey Mobility
                </span>
                <span style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.6)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  Synchronized Groups
                </span>
              </div>

              <div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.4rem, 2.2vw, 1.85rem)",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    marginBottom: "0.5rem",
                  }}
                >
                  Group Journeys, High-Speed Rail &amp; Events
                </h3>
                <p
                  style={{
                    fontSize: "0.9375rem",
                    color: "rgba(255, 255, 255, 0.8)",
                    lineHeight: 1.6,
                    maxWidth: "580px",
                    marginBottom: "1rem",
                  }}
                >
                  Modern luxury coach hire, cross-border European high-speed rail bookings, and guaranteed
                  ticketing for premier international sporting matches and cultural spectacles.
                </p>
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  <span className="ea-travel-pill" style={{ fontSize: "0.625rem" }}>Modern Coaches</span>
                  <span className="ea-travel-pill" style={{ fontSize: "0.625rem" }}>Cross-Border Rail</span>
                  <span className="ea-travel-pill" style={{ fontSize: "0.625rem" }}>Event Access</span>
                </div>
              </div>
            </div>
          </SlideUp>
        </div>
      </PageContainer>
    </Section>
  );
}
