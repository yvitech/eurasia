"use client";

import React from "react";
import Image from "next/image";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Button } from "@/components/ui/Button";
import { FadeIn, SlideUp } from "@/components/animation/Reveal";
import {
  Compass,
  GraduationCap,
  HeartPulse,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { TRAVEL_DMC_DATA } from "@/data/travel";
import { EDUCATION_DATA } from "@/data/education";
import { HEALTHCARE_DATA } from "@/data/healthcare";

export function ThreeVerticalsShowcase() {
  return (
    <Section
      id="verticals-showcase"
      theme="dark"
      spacing="spacious"
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      <PageContainer>
        <SectionHeading
          eyebrow="PORTFOLIO IMMERSION"
          title="Three Distinct Disciplines."
          titleHighlight="Tailored to Global Needs."
          description="Explore our specialized operations across Destination Management, Academic Pathways, and Healthcare Facilitation."
          align="center"
        />

        <div style={{ display: "flex", flexDirection: "column", gap: "5rem" }}>
          {/* ============================================================
              1. TRAVEL & TOURISM SHOWCASE (LARGE 8-COL FEATURE + 4-COL PANEL)
              ============================================================ */}
          <div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "2rem",
              }}
              className="ea-editorial-split"
            >
              {/* Left / 8-Column Feature with Destination Imagery */}
              <FadeIn>
                <div
                  className="ea-glass-lvl2"
                  style={{
                    position: "relative",
                    borderRadius: "var(--radius-xl)",
                    overflow: "hidden",
                    minHeight: "440px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    padding: "clamp(2rem, 4vw, 3rem)",
                    border: "1px solid rgba(7, 135, 154, 0.35)",
                  }}
                >
                  {/* Background Destination Image */}
                  <Image
                    src="/images/heroes/travel.jpg"
                    alt="Euro Asia Travel & Events DMC Destination Operations"
                    fill
                    sizes="(max-width: 1024px) 100vw, 65vw"
                    style={{ objectFit: "cover", objectPosition: "center 30%", zIndex: 0 }}
                  />

                  {/* Dark Gradient Overlay for Contrast */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(5, 8, 22, 0.4) 0%, rgba(5, 8, 22, 0.75) 50%, rgba(5, 8, 22, 0.96) 100%)",
                      zIndex: 1,
                    }}
                    aria-hidden="true"
                  />

                  {/* Content on top */}
                  <div style={{ position: "relative", zIndex: 2 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: "12px",
                          backgroundColor: "rgba(7, 135, 154, 0.35)",
                          color: "var(--brand-teal-light)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Compass size={22} />
                      </div>
                      <span className="ea-bento-badge ea-bento-badge--active">
                        14+ Years Active DMC
                      </span>
                    </div>

                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
                        fontWeight: 800,
                        color: "#FFFFFF",
                        lineHeight: "1.2",
                        marginBottom: "0.75rem",
                      }}
                    >
                      Travel & Tourism
                    </h3>

                    <p
                      style={{
                        fontSize: "1rem",
                        color: "rgba(255, 255, 255, 0.88)",
                        lineHeight: "1.65",
                        maxWidth: "600px",
                        marginBottom: "1.75rem",
                      }}
                    >
                      Euro Asia Travel &amp; Events DMC specializes in leisure journeys, bespoke VIP itineraries,
                      high-touch corporate travel, and full-scale M.I.C.E. ground handling across
                      iconic European and Asian destinations.
                    </p>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginBottom: "1.5rem" }}>
                      {TRAVEL_DMC_DATA.keyHubs.map((hub) => (
                        <div
                          key={hub}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.4rem",
                            fontSize: "0.75rem",
                            padding: "0.25rem 0.65rem",
                            borderRadius: "var(--radius-pill)",
                            backgroundColor: "rgba(255, 255, 255, 0.08)",
                            color: "rgba(255, 255, 255, 0.9)",
                          }}
                        >
                          <MapPin size={12} style={{ color: "var(--brand-teal-light)" }} />
                          <span>{hub} Desk</span>
                        </div>
                      ))}
                    </div>

                    <Button href="/business-verticals/travel/" variant="gold" size="md">
                      Explore Travel & Tourism →
                    </Button>
                  </div>
                </div>
              </FadeIn>

              {/* Right / 4-Column Capability Highlights */}
              <SlideUp delay={0.15}>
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
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontSize: "0.75rem",
                        fontFamily: "var(--font-display)",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.12em",
                        color: "var(--brand-teal-light)",
                        display: "block",
                        marginBottom: "0.5rem",
                      }}
                    >
                      DMC Capabilities
                    </span>

                    <h4
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.25rem",
                        fontWeight: 700,
                        color: "#FFFFFF",
                        marginBottom: "1.25rem",
                      }}
                    >
                      Ground Handling Precision
                    </h4>

                    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                      {TRAVEL_DMC_DATA.services.slice(0, 4).map((srv) => (
                        <div
                          key={srv.title}
                          style={{
                            padding: "0.85rem 1rem",
                            borderRadius: "var(--radius-md)",
                            backgroundColor: "rgba(255, 255, 255, 0.03)",
                            border: "1px solid rgba(255, 255, 255, 0.07)",
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
                            <CheckCircle2 size={15} style={{ color: "var(--brand-teal-light)" }} />
                            <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "#FFFFFF" }}>
                              {srv.title}
                            </span>
                          </div>
                          <p style={{ fontSize: "0.78125rem", color: "rgba(255, 255, 255, 0.65)", margin: 0, lineHeight: 1.5 }}>
                            {srv.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    style={{
                      marginTop: "1.5rem",
                      paddingTop: "1rem",
                      borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                      fontSize: "0.75rem",
                      color: "rgba(255, 255, 255, 0.5)",
                    }}
                  >
                    Direct allotments, licensed drivers & 24/7 destination support.
                  </div>
                </div>
              </SlideUp>
            </div>
          </div>

          {/* ============================================================
              2. EDUCATION SHOWCASE (INVERTED EDITORIAL COMPOSITION)
              ============================================================ */}
          <div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "2rem",
              }}
              className="ea-editorial-split"
            >
              {/* Left Column: Editorial Information & Pillars */}
              <SlideUp delay={0.1}>
                <div
                  className="ea-glass-lvl2"
                  style={{
                    padding: "2.5rem",
                    borderRadius: "var(--radius-xl)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: "100%",
                    boxSizing: "border-box",
                    border: "1px solid rgba(245, 166, 35, 0.3)",
                  }}
                >
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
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
                      <span className="ea-bento-badge">Foundation Division</span>
                    </div>

                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
                        fontWeight: 800,
                        color: "#FFFFFF",
                        lineHeight: "1.2",
                        marginBottom: "0.5rem",
                      }}
                    >
                      Education
                    </h3>

                    <span
                      style={{
                        fontSize: "0.8125rem",
                        fontFamily: "var(--font-display)",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        color: "var(--brand-gold)",
                        display: "block",
                        marginBottom: "1.25rem",
                      }}
                    >
                      Global Learning & Academic Pathways
                    </span>

                    <p
                      style={{
                        fontSize: "0.9375rem",
                        color: "rgba(255, 255, 255, 0.8)",
                        lineHeight: "1.7",
                        marginBottom: "1.75rem",
                      }}
                    >
                      {EDUCATION_DATA.vision} We build frameworks that facilitate cross-border student
                      exchanges, institutional research collaborations, and executive learning cohorts.
                    </p>

                    <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", marginBottom: "2rem" }}>
                      {EDUCATION_DATA.focusAreas.map((area) => (
                        <div
                          key={area.title}
                          style={{
                            padding: "0.75rem 1rem",
                            borderRadius: "var(--radius-md)",
                            backgroundColor: "rgba(255, 255, 255, 0.03)",
                            border: "1px solid rgba(255, 255, 255, 0.08)",
                          }}
                        >
                          <div style={{ fontWeight: 600, color: "#FFFFFF", fontSize: "0.875rem", marginBottom: "0.2rem" }}>
                            {area.title}
                          </div>
                          <div style={{ fontSize: "0.78125rem", color: "rgba(255, 255, 255, 0.65)" }}>
                            {area.description}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Button href="/business-verticals/education/" variant="gold" size="md">
                      Explore Education →
                    </Button>
                  </div>
                </div>
              </SlideUp>

              {/* Right Column: Architectural Image & Glass Backdrop */}
              <FadeIn>
                <div
                  style={{
                    position: "relative",
                    borderRadius: "var(--radius-xl)",
                    overflow: "hidden",
                    minHeight: "440px",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    padding: "2.5rem",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                  }}
                >
                  <Image
                    src="/images/heroes/education.jpg"
                    alt="Euro Asia Education Pathways and Institutional Partnerships"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    style={{ objectFit: "cover", objectPosition: "center 30%", zIndex: 0 }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(5, 8, 22, 0.3) 0%, rgba(5, 8, 22, 0.7) 60%, rgba(5, 8, 22, 0.95) 100%)",
                      zIndex: 1,
                    }}
                    aria-hidden="true"
                  />
                  <div style={{ position: "relative", zIndex: 2 }}>
                    <div
                      style={{
                        padding: "1.25rem",
                        borderRadius: "var(--radius-lg)",
                        backgroundColor: "rgba(9, 17, 46, 0.75)",
                        backdropFilter: "blur(16px)",
                        border: "1px solid rgba(245, 166, 35, 0.25)",
                      }}
                    >
                      <span style={{ fontSize: "0.75rem", color: "var(--brand-gold)", fontWeight: 700, textTransform: "uppercase" }}>
                        Growth Outlook
                      </span>
                      <p style={{ fontSize: "0.8125rem", color: "rgba(255, 255, 255, 0.75)", margin: "0.35rem 0 0 0", lineHeight: 1.5 }}>
                        Fostering international academic mobility through bilateral institutional relationships.
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>

          {/* ============================================================
              3. HEALTHCARE SHOWCASE (CALM CLINICAL SOPHISTICATION)
              ============================================================ */}
          <div>
            <FadeIn>
              <div
                className="ea-glass-lvl2"
                style={{
                  position: "relative",
                  borderRadius: "var(--radius-xl)",
                  overflow: "hidden",
                  border: "1px solid rgba(12, 165, 189, 0.3)",
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr",
                    gap: "2rem",
                  }}
                  className="ea-editorial-split"
                >
                  {/* Left: Narrative & Focus Areas */}
                  <div
                    style={{
                      padding: "clamp(2rem, 4vw, 3rem)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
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
                        <span className="ea-bento-badge">Foundation Division</span>
                      </div>

                      <h3
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
                          fontWeight: 800,
                          color: "#FFFFFF",
                          lineHeight: "1.2",
                          marginBottom: "0.5rem",
                        }}
                      >
                        Healthcare
                      </h3>

                      <span
                        style={{
                          fontSize: "0.8125rem",
                          fontFamily: "var(--font-display)",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                          color: "var(--brand-teal-light)",
                          display: "block",
                          marginBottom: "1.25rem",
                        }}
                      >
                        Health Networks & Medical Facilitation
                      </span>

                      <p
                        style={{
                          fontSize: "0.9375rem",
                          color: "rgba(255, 255, 255, 0.8)",
                          lineHeight: "1.7",
                          marginBottom: "2rem",
                        }}
                      >
                        {HEALTHCARE_DATA.vision} We develop trusted international pathways combining
                        specialized medical consultations, wellness travel, and clinical ecosystem collaborations.
                      </p>

                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                          gap: "1rem",
                          marginBottom: "2.5rem",
                        }}
                      >
                        {HEALTHCARE_DATA.focusAreas.map((area) => (
                          <div
                            key={area.title}
                            style={{
                              padding: "1rem",
                              borderRadius: "var(--radius-md)",
                              backgroundColor: "rgba(255, 255, 255, 0.03)",
                              border: "1px solid rgba(255, 255, 255, 0.08)",
                            }}
                          >
                            <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "#FFFFFF", display: "block", marginBottom: "0.25rem" }}>
                              {area.title}
                            </span>
                            <p style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.65)", margin: 0, lineHeight: 1.5 }}>
                              {area.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Button href="/business-verticals/healthcare/" variant="primary" size="md">
                        Explore Healthcare →
                      </Button>
                    </div>
                  </div>

                  {/* Right: Human / Wellness Atmosphere Image */}
                  <div
                    style={{
                      position: "relative",
                      minHeight: "360px",
                      borderRadius: "var(--radius-lg)",
                      overflow: "hidden",
                      margin: "1.5rem",
                    }}
                  >
                    <Image
                      src="/images/heroes/healthcare.jpg"
                      alt="Euro Asia Healthcare Network and Medical Facilitation"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      style={{ objectFit: "cover", objectPosition: "center 30%" }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(180deg, rgba(5, 8, 22, 0.2) 0%, rgba(5, 8, 22, 0.75) 100%)",
                      }}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}
