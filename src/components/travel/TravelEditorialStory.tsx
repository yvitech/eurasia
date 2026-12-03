"use client";

import React from "react";
import Image from "next/image";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SlideUp, FadeIn } from "@/components/animation/Reveal";
import { MapPin, Sparkles } from "lucide-react";

export function TravelEditorialStory() {
  return (
    <Section id="destination-story" theme="dark" spacing="spacious">
      <PageContainer>
        <SectionHeading
          eyebrow="EDITORIAL DESTINATION ESSAY"
          eyebrowColor="gold"
          title="The Art of Regional Mastery &"
          titleHighlight="Discreet Ground Execution."
          description="True ground management demands deep local intuition, direct venue relationships, and the quiet capability to unlock extraordinary experiences across world-renowned geographies."
        />

        <div className="ea-travel-editorial-story">
          {/* Spread 1: 7 cols (Large Bali Rice Terrace) + 5 cols (Editorial Quote & Context) */}
          <div className="ea-travel-editorial-spread ea-travel-editorial-spread--left">
            <SlideUp delay={0.1}>
              <div
                className="ea-travel-frame"
                style={{ minHeight: "480px", height: "clamp(420px, 48vh, 560px)" }}
              >
                <Image
                  src="/images/locations/niklas-weiss--2WlTWZLnRc-unsplash.jpg"
                  alt="Ubud lush stepped rice terraces, Bali"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="ea-travel-frame__img"
                  style={{ objectPosition: "center 45%" }}
                />
                <div className="ea-travel-frame__caption">
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span className="ea-travel-pill ea-travel-pill--gold" style={{ fontSize: "0.625rem" }}>
                      BALI · INDONESIA
                    </span>
                    <span style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.6)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      Island Logistics &amp; Retreats
                    </span>
                  </div>
                  <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#FFFFFF", fontSize: "1.15rem", marginTop: "0.25rem" }}>
                    Quiet Sanctuaries &amp; Authentic Cultural Access
                  </h4>
                </div>
              </div>
            </SlideUp>

            <SlideUp delay={0.2}>
              <div className="ea-travel-quote-card">
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.25rem" }}>
                  <Sparkles size={16} style={{ color: "var(--brand-gold)" }} />
                  <span style={{ fontSize: "0.6875rem", fontFamily: "var(--font-display)", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--brand-gold)" }}>
                    Editorial Perspective
                  </span>
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.1rem, 1.8vw, 1.3rem)",
                    fontWeight: 600,
                    lineHeight: 1.55,
                    color: "#FFFFFF",
                    marginBottom: "1.5rem",
                  }}
                >
                  &ldquo;Every landscape holds nuances that generic itineraries overlook. We embed our own
                  coordinators and licensed guides on the ground to negotiate privileged entries, bypass congestion,
                  and ensure seamless continuity from tarmac to terrace.&rdquo;
                </p>
                <div style={{ borderTop: "1px solid rgba(255, 255, 255, 0.1)", paddingTop: "1.25rem" }}>
                  <div style={{ fontSize: "0.8125rem", fontWeight: 700, color: "#FFFFFF", fontFamily: "var(--font-display)" }}>
                    Euro Asia Travel &amp; Events DMC Operations
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.6)", marginTop: "0.2rem" }}>
                    Specialized Destination Desks: Bali &amp; Southeast Asia
                  </div>
                </div>
              </div>
            </SlideUp>
          </div>

          {/* Spread 2: 5 cols (London Frame) + 7 cols (Vietnam Waterway Karst Frame) */}
          <div className="ea-travel-editorial-spread ea-travel-editorial-spread--right">
            <SlideUp delay={0.15}>
              <div
                className="ea-travel-frame"
                style={{ minHeight: "440px", height: "clamp(380px, 42vh, 480px)" }}
              >
                <Image
                  src="/images/locations/marcin-nowak-iXqTqC-f6jI-unsplash.jpg"
                  alt="Westminster Bridge and Palace of Westminster, London"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="ea-travel-frame__img"
                  style={{ objectPosition: "center 30%" }}
                />
                <div className="ea-travel-frame__caption">
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span className="ea-travel-pill ea-travel-pill--teal" style={{ fontSize: "0.625rem" }}>
                      LONDON · EUROPE
                    </span>
                    <span style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.6)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      Cross-Border Gateway
                    </span>
                  </div>
                  <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#FFFFFF", fontSize: "1.1rem", marginTop: "0.25rem" }}>
                    Executive Disposal Fleets &amp; Continental Rail
                  </h4>
                </div>
              </div>
            </SlideUp>

            <SlideUp delay={0.25}>
              <div
                className="ea-travel-frame"
                style={{ minHeight: "440px", height: "clamp(380px, 42vh, 480px)" }}
              >
                <Image
                  src="/images/locations/ruslan-bardash-8MhejqEghLk-unsplash.jpg"
                  alt="Ninh Binh karst waters and limestone peaks, Vietnam"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="ea-travel-frame__img"
                  style={{ objectPosition: "center 50%" }}
                />
                <div className="ea-travel-frame__caption">
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span className="ea-travel-pill ea-travel-pill--gold" style={{ fontSize: "0.625rem" }}>
                      VIETNAM · SOUTHEAST ASIA
                    </span>
                    <span style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.6)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      Heritage Itineraries
                    </span>
                  </div>
                  <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#FFFFFF", fontSize: "1.15rem", marginTop: "0.25rem" }}>
                    Limestone Waterways &amp; Private Expeditions
                  </h4>
                </div>
              </div>
            </SlideUp>
          </div>

          {/* Editorial Hub Network Index Bar */}
          <FadeIn delay={0.2}>
            <div
              style={{
                borderRadius: "var(--radius-xl, 20px)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                backgroundColor: "rgba(9, 17, 46, 0.55)",
                backdropFilter: "blur(16px)",
                padding: "2rem 2.5rem",
                marginTop: "1rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.25rem" }}>
                <MapPin size={16} style={{ color: "var(--brand-teal-light)" }} />
                <span style={{ fontSize: "0.6875rem", fontFamily: "var(--font-display)", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--brand-teal-light)" }}>
                  Verified Direct Operating Desks
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "1.5rem",
                }}
              >
                <div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "0.75rem", fontWeight: 700, color: "var(--brand-gold)", letterSpacing: "0.08em" }}>
                    01 / LONDON
                  </div>
                  <div style={{ fontSize: "0.9375rem", fontWeight: 600, color: "#FFFFFF", marginTop: "0.2rem" }}>
                    United Kingdom &amp; Europe
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.6)", marginTop: "0.2rem" }}>
                    Cross-Border High-Speed Rail &amp; Executive Fleets
                  </div>
                </div>

                <div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "0.75rem", fontWeight: 700, color: "var(--brand-gold)", letterSpacing: "0.08em" }}>
                    02 / VIETNAM
                  </div>
                  <div style={{ fontSize: "0.9375rem", fontWeight: 600, color: "#FFFFFF", marginTop: "0.2rem" }}>
                    Indochina Ground Operations
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.6)", marginTop: "0.2rem" }}>
                    Karst Expeditions, Heritage Tours &amp; Luxury Cruises
                  </div>
                </div>

                <div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "0.75rem", fontWeight: 700, color: "var(--brand-gold)", letterSpacing: "0.08em" }}>
                    03 / BALI
                  </div>
                  <div style={{ fontSize: "0.9375rem", fontWeight: 600, color: "#FFFFFF", marginTop: "0.2rem" }}>
                    Indonesia &amp; Archipelago
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.6)", marginTop: "0.2rem" }}>
                    Private Villa Allotments, VIP Concierge &amp; Transfers
                  </div>
                </div>

                <div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "0.75rem", fontWeight: 700, color: "var(--brand-gold)", letterSpacing: "0.08em" }}>
                    04 / HYDERABAD
                  </div>
                  <div style={{ fontSize: "0.9375rem", fontWeight: 600, color: "#FFFFFF", marginTop: "0.2rem" }}>
                    India &amp; South Asia Hub
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.6)", marginTop: "0.2rem" }}>
                    MICE Coordination, Delegate Assemblies &amp; Logistics
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </PageContainer>
    </Section>
  );
}
