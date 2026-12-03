"use client";

import React from "react";
import Image from "next/image";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { FadeIn, SlideUp } from "@/components/animation/Reveal";
import { PageTransition } from "@/components/animation/PageTransition";
import { CinematicHero } from "@/components/sections/CinematicHero";
import { TravelMomentsGallery } from "@/components/sections/TravelMomentsGallery";
import { HEROES_DATA } from "@/data/heroes";
import { BUSINESS_VERTICALS } from "@/data/verticals";
import { TRAVEL_DMC_DATA } from "@/data/travel";
import { REGIONAL_HUBS } from "@/data/locations";
import { PARTNER_ECOSYSTEM } from "@/data/partners";
import {
  Compass,
  GraduationCap,
  HeartPulse,
  Plane,
  ArrowRight,
  Globe,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Users,
  Handshake,
} from "lucide-react";

export default function HomePage() {
  const iconMap = {
    Compass,
    GraduationCap,
    HeartPulse,
    Plane,
  };

  return (
    <PageTransition>
      {/* ============================================================
          SECTION 01 — CINEMATIC HERO (GLOBAL EURO ASIA GROUP)
          ============================================================ */}
      <CinematicHero {...HEROES_DATA.home} />

      {/* ============================================================
          SECTION 02 — GROUP INTRODUCTION (STRONG EDITORIAL STATEMENT)
          ============================================================ */}
      <Section
        id="overview"
        theme="dark"
        spacing="spacious"
        style={{ borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}
      >
        <PageContainer>
          <div style={{ maxWidth: "900px", margin: "0 auto" }}>
            <FadeIn>
              <div style={{ textAlign: "center", marginBottom: "3rem" }}>
                <span className="eyebrow" style={{ marginBottom: "1rem" }}>
                  Institutional Purpose
                </span>
                <h2
                  className="text-h2"
                  style={{
                    color: "#FFFFFF",
                    marginBottom: "1.5rem",
                    lineHeight: "1.2",
                  }}
                >
                  A group built around{" "}
                  <span className="text-gradient-teal">people, progress</span> and{" "}
                  <span className="text-gradient-gold">global possibilities.</span>
                </h2>
                <p
                  className="text-body-lg"
                  style={{
                    color: "rgba(255, 255, 255, 0.8)",
                    maxWidth: "760px",
                    margin: "0 auto 2.5rem auto",
                    lineHeight: "1.75",
                  }}
                >
                  Headquartered across strategic European and Asian gateways, Euro Asia Group
                  stewards a multi-disciplinary enterprise uniting industry experience, operational
                  rigor, and human care. From high-touch destination handling to cross-border
                  learning pathways and specialized medical facilitation, we build lasting connections
                  that empower clients, institutions, and communities.
                </p>
              </div>
            </FadeIn>

            {/* 3 Qualitative Philosophy Pillars */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "1.5rem",
                marginBottom: "2.5rem",
              }}
            >
              <SlideUp delay={0.1}>
                <div
                  className="ea-glass-lvl2"
                  style={{ padding: "2rem", borderRadius: "var(--radius-lg)", height: "100%" }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "10px",
                      backgroundColor: "rgba(7, 135, 154, 0.2)",
                      color: "var(--brand-teal-light)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "1.25rem",
                    }}
                  >
                    <Users size={22} />
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      fontSize: "1.15rem",
                      marginBottom: "0.5rem",
                    }}
                  >
                    People-First Stewardship
                  </h3>
                  <p
                    style={{
                      fontSize: "0.875rem",
                      color: "rgba(255, 255, 255, 0.65)",
                      lineHeight: "1.6",
                    }}
                  >
                    Every engagement is shaped around individual aspirations, tailored delivery,
                    and personalized service execution.
                  </p>
                </div>
              </SlideUp>

              <SlideUp delay={0.2}>
                <div
                  className="ea-glass-lvl2"
                  style={{ padding: "2rem", borderRadius: "var(--radius-lg)", height: "100%" }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "10px",
                      backgroundColor: "rgba(245, 166, 35, 0.2)",
                      color: "var(--brand-gold)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "1.25rem",
                    }}
                  >
                    <Globe size={22} />
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      fontSize: "1.15rem",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Cross-Border Mobility
                  </h3>
                  <p
                    style={{
                      fontSize: "0.875rem",
                      color: "rgba(255, 255, 255, 0.65)",
                      lineHeight: "1.6",
                    }}
                  >
                    Connecting Asian and European hubs through trusted ground logistics, accredited
                    partnerships, and multilingual teams.
                  </p>
                </div>
              </SlideUp>

              <SlideUp delay={0.3}>
                <div
                  className="ea-glass-lvl2"
                  style={{ padding: "2rem", borderRadius: "var(--radius-lg)", height: "100%" }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "10px",
                      backgroundColor: "rgba(7, 135, 154, 0.2)",
                      color: "var(--brand-teal-light)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "1.25rem",
                    }}
                  >
                    <ShieldCheck size={22} />
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      fontSize: "1.15rem",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Sustainable Growth
                  </h3>
                  <p
                    style={{
                      fontSize: "0.875rem",
                      color: "rgba(255, 255, 255, 0.65)",
                      lineHeight: "1.6",
                    }}
                  >
                    Cultivating enduring institutional trust with transparent governance, strict safety
                    compliance, and vendor relationships.
                  </p>
                </div>
              </SlideUp>
            </div>

            <div style={{ textAlign: "center" }}>
              <Button href="/about/" variant="outline" size="md">
                Discover Our Heritage & Vision →
              </Button>
            </div>
          </div>
        </PageContainer>
      </Section>

      {/* ============================================================
          SECTION 03 — BUSINESS VERTICALS (BALANCED 2x2 BENTO)
          ============================================================ */}
      <Section id="verticals-section" theme="deepNavy" spacing="spacious">
        <PageContainer>
          <SectionHeading
            eyebrow="Core Enterprise Portfolio"
            title="Core Business Verticals."
            titleHighlight="One Group Standard."
            description="Our divisions deliver specialized capabilities while sharing unified institutional ethics and operational precision."
            align="center"
          />

          <div className="ea-verticals-grid-2x2">
            {BUSINESS_VERTICALS.map((vertical, index) => {
              const Icon = iconMap[vertical.iconName] || Compass;
              const isVerified = vertical.verifiedStatus === "active";

              return (
                <SlideUp key={vertical.id} delay={0.1 * index}>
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
                      overflow: "hidden",
                    }}
                  >
                    <div>
                      {/* Card Header: Icon & Badge */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          marginBottom: "1.5rem",
                        }}
                      >
                        <div
                          style={{
                            width: 52,
                            height: 52,
                            borderRadius: "14px",
                            backgroundColor: vertical.accentGlow,
                            color: vertical.accentColor,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Icon size={26} />
                        </div>
                        <span
                          className={`ea-bento-badge ${
                            isVerified ? "ea-bento-badge--active" : ""
                          }`}
                        >
                          {isVerified ? "14+ Yrs Active DMC" : "Foundation Division"}
                        </span>
                      </div>

                      <h3
                        className="text-h3"
                        style={{ color: "#FFFFFF", marginBottom: "0.35rem" }}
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
                      <p
                        style={{
                          fontSize: "0.9375rem",
                          color: "rgba(255, 255, 255, 0.78)",
                          lineHeight: "1.65",
                          marginBottom: "1.5rem",
                        }}
                      >
                        {vertical.highlightSummary}
                      </p>

                      {/* Capabilities List */}
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "0.6rem",
                          marginBottom: "2rem",
                          paddingTop: "1.25rem",
                          borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                        }}
                      >
                        {vertical.capabilities.map((cap) => (
                          <div
                            key={cap}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "0.5rem",
                              fontSize: "0.8125rem",
                              color: "rgba(255, 255, 255, 0.85)",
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

                    <div
                      style={{
                        paddingTop: "1.25rem",
                        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                      }}
                    >
                      <Button
                        href={vertical.href}
                        variant={isVerified ? "gold" : "outline"}
                        size="sm"
                        className="ea-w-full ea-justify-center"
                      >
                        Explore {vertical.title} <ArrowRight size={14} />
                      </Button>
                    </div>
                  </div>
                </SlideUp>
              );
            })}
          </div>
        </PageContainer>
      </Section>

      {/* ============================================================
          SECTION 04 — FEATURED TRAVEL (EDITORIAL SPLIT LAYOUT)
          ============================================================ */}
      <Section
        theme="dark"
        spacing="spacious"
        style={{ borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}
      >
        <PageContainer>
          <div className="ea-editorial-split">
            {/* Left Column: Headline, Narrative & Service Pills */}
            <FadeIn>
              <div>
                <span className="eyebrow eyebrow-gold" style={{ marginBottom: "0.75rem" }}>
                  Verified Destination Management
                </span>
                <h2
                  className="text-h2"
                  style={{
                    color: "#FFFFFF",
                    marginBottom: "1.25rem",
                    lineHeight: "1.2",
                  }}
                >
                  Personalized Destination Experiences Built on{" "}
                  <span className="text-gradient-teal">14+ Years of Industry Trust</span>
                </h2>
                <p
                  className="text-body-lg"
                  style={{
                    color: "rgba(255, 255, 255, 0.8)",
                    marginBottom: "1.75rem",
                    lineHeight: "1.65",
                  }}
                >
                  {TRAVEL_DMC_DATA.description} Operating with customer-first precision, our
                  destination desks coordinate direct allotments, vetted transport fleets, and
                  multilingual local guides across premier Asian and European routes.
                </p>

                {/* Verified Service Grid Badges */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "0.75rem",
                    marginBottom: "2.25rem",
                  }}
                >
                  {TRAVEL_DMC_DATA.services.slice(0, 6).map((srv) => (
                    <div
                      key={srv.title}
                      style={{
                        padding: "0.6rem 0.85rem",
                        borderRadius: "var(--radius-sm)",
                        background: "rgba(255, 255, 255, 0.04)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        fontSize: "0.8125rem",
                        color: "rgba(255, 255, 255, 0.85)",
                      }}
                    >
                      <CheckCircle2 size={14} style={{ color: "var(--brand-teal-light)", flexShrink: 0 }} />
                      <span>{srv.title}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
                  <Button href="/business-verticals/travel/" variant="gold" size="md">
                    Explore Travel & Tourism
                  </Button>
                  <Button href="/enquire/" variant="outline" size="md">
                    Enquire for Travel Operations
                  </Button>
                </div>
              </div>
            </FadeIn>

            {/* Right Column: Layered Floating Visual Experience Card */}
            <SlideUp delay={0.15}>
              <div
                className="ea-glass-lvl3"
                style={{
                  padding: "2.5rem",
                  borderRadius: "var(--radius-xl)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingBottom: "1.5rem",
                    marginBottom: "1.75rem",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <Image
                      src="/logo.png"
                      alt="Euro Asia"
                      width={842}
                      height={442}
                      style={{ height: "40px", width: "auto", objectFit: "contain" }}
                    />
                    <div>
                      <div
                        style={{
                          fontFamily: "var(--font-display)",
                          fontWeight: 800,
                          fontSize: "1.05rem",
                          color: "#FFFFFF",
                        }}
                      >
                        Euro Asia Travel &amp; Events DMC
                      </div>
                      <div
                        style={{
                          fontSize: "0.6875rem",
                          color: "var(--brand-teal-light)",
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                        }}
                      >
                        Destination Management Company
                      </div>
                    </div>
                  </div>
                  <span className="ea-bento-badge ea-bento-badge--active">
                    Active DMC
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  <div
                    style={{
                      padding: "1.25rem",
                      borderRadius: "var(--radius-md)",
                      backgroundColor: "rgba(7, 135, 154, 0.12)",
                      border: "1px solid rgba(7, 135, 154, 0.3)",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "2.25rem",
                        fontWeight: 800,
                        color: "var(--brand-gold)",
                        display: "block",
                        lineHeight: 1,
                      }}
                    >
                      14+ Years
                    </span>
                    <span
                      style={{
                        fontSize: "0.8125rem",
                        color: "#FFFFFF",
                        fontWeight: 600,
                        marginTop: "0.35rem",
                        display: "block",
                      }}
                    >
                      Continuous Tourism & Ground Operations
                    </span>
                    <p
                      style={{
                        fontSize: "0.75rem",
                        color: "rgba(255, 255, 255, 0.65)",
                        margin: "0.25rem 0 0 0",
                      }}
                    >
                      Direct allotments, dedicated fleets, and round-the-clock destination handling.
                    </p>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    <span
                      style={{
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        color: "rgba(255, 255, 255, 0.5)",
                      }}
                    >
                      Key Operational Desks
                    </span>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "0.75rem",
                      }}
                    >
                      {TRAVEL_DMC_DATA.keyHubs.map((hub) => (
                        <div
                          key={hub}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            fontSize: "0.875rem",
                            color: "#FFFFFF",
                          }}
                        >
                          <MapPin size={14} style={{ color: "var(--brand-teal-light)" }} />
                          <span>{hub} Desk</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Destination Photography Strip */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, 1fr)",
                      gap: "0.65rem",
                      paddingTop: "0.5rem",
                    }}
                  >
                    {[
                      {
                        src: "/images/experiences/gili-beach-fun.jpg",
                        alt: "Travelers on sunny Gili beach, Indonesia",
                      },
                      {
                        src: "/images/experiences/hoi-an-lanterns.jpg",
                        alt: "Hoi An lantern river cruise, Vietnam",
                      },
                      {
                        src: "/images/experiences/amsterdam-canal-boats.jpg",
                        alt: "Sunny Amsterdam canal boat cruise, Netherlands",
                      },
                    ].map((photo) => (
                      <div
                        key={photo.src}
                        style={{
                          position: "relative",
                          aspectRatio: "16 / 10",
                          borderRadius: "10px",
                          overflow: "hidden",
                          border: "1px solid rgba(255, 255, 255, 0.14)",
                        }}
                      >
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          loading="lazy"
                          sizes="(max-width: 768px) 33vw, 180px"
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </SlideUp>
          </div>
        </PageContainer>
      </Section>

      {/* ============================================================
          SECTION 04B — REAL TRAVEL MOMENTS & EXPERIENCES
          ============================================================ */}
      <TravelMomentsGallery />

      {/* ============================================================
          SECTION 05 — GLOBAL PRESENCE (VERIFIED HUBS MATRIX)
          ============================================================ */}
      <Section theme="gradient" spacing="spacious">
        <PageContainer>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "1.5rem",
              marginBottom: "3rem",
            }}
          >
            <div>
              <span className="eyebrow" style={{ marginBottom: "0.75rem" }}>
                Operating Network
              </span>
              <h2 className="text-h2" style={{ color: "#FFFFFF", lineHeight: "1.2" }}>
                Connected Across <span className="text-gradient-teal">Asia & Europe</span>
              </h2>
            </div>
            <Button href="/global-presence/" variant="outline" size="sm">
              Explore Regional Network →
            </Button>
          </div>

          <div
            className="ea-glass-lvl2"
            style={{
              padding: "2rem",
              borderRadius: "var(--radius-xl)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Coordinate Grid Texture */}
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "320px",
                borderRadius: "14px",
                backgroundColor: "var(--bg-dark-elevated)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: 0.12,
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)",
                  backgroundSize: "36px 36px",
                }}
              />

              {/* Dynamic Interactive Hub Pins */}
              <div style={{ position: "relative", zIndex: 10, width: "100%", height: "100%" }}>
                {REGIONAL_HUBS.map((hub) => {
                  const topPercent = (hub.coordinates.y / 400) * 100;
                  const leftPercent = (hub.coordinates.x / 900) * 100;

                  return (
                    <div
                      key={hub.city}
                      style={{
                        position: "absolute",
                        top: `${topPercent}%`,
                        left: `${leftPercent}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                    >
                      <div
                        style={{
                          position: "relative",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <div
                          style={{
                            width: 16,
                            height: 16,
                            borderRadius: "50%",
                            backgroundColor: "var(--brand-teal)",
                            opacity: 0.7,
                            position: "absolute",
                          }}
                        />
                        <div
                          style={{
                            width: 10,
                            height: 10,
                            borderRadius: "50%",
                            backgroundColor: "var(--brand-gold)",
                            position: "relative",
                            zIndex: 10,
                            border: "2px solid var(--bg-dark)",
                            boxShadow: "0 0 10px var(--brand-gold)",
                          }}
                        />
                      </div>
                      <div
                        style={{
                          marginTop: "0.4rem",
                          marginLeft: "-1rem",
                          whiteSpace: "nowrap",
                          backgroundColor: "rgba(5, 8, 22, 0.92)",
                          padding: "0.25rem 0.65rem",
                          borderRadius: "6px",
                          border: "1px solid rgba(255, 255, 255, 0.16)",
                          fontSize: "0.75rem",
                          fontFamily: "var(--font-display)",
                          fontWeight: 600,
                          color: "#FFFFFF",
                          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.4)",
                        }}
                      >
                        {hub.city}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  position: "absolute",
                  bottom: "1rem",
                  left: "1rem",
                  fontSize: "0.75rem",
                  color: "rgba(255, 255, 255, 0.5)",
                  zIndex: 20,
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <Globe size={13} style={{ color: "var(--brand-teal-light)" }} />
                <span>Interactive SVG world coordinate framework (Phase 0 layout).</span>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "1.5rem",
                marginTop: "1.75rem",
                paddingTop: "1.5rem",
                borderTop: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              {REGIONAL_HUBS.map((hub) => (
                <div key={hub.city} style={{ display: "flex", flexDirection: "column" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      fontSize: "1.05rem",
                    }}
                  >
                    {hub.city}
                  </span>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--brand-teal-light)",
                      marginTop: "2px",
                      fontWeight: 600,
                    }}
                  >
                    {hub.country}
                  </span>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "rgba(255, 255, 255, 0.55)",
                      marginTop: "4px",
                      lineHeight: "1.4",
                    }}
                  >
                    {hub.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </PageContainer>
      </Section>

      {/* ============================================================
          SECTION 06 — WHY EURO ASIA (INSTITUTIONAL DISTINCTION)
          ============================================================ */}
      <Section theme="dark" spacing="spacious">
        <PageContainer>
          <SectionHeading
            eyebrow="Institutional Rigor"
            title="The Principles That Define Us"
            description="Our operational model is anchored in shared ethics, disciplined execution, and long-term partnership commitment."
            align="center"
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {TRAVEL_DMC_DATA.pillars.map((pillar) => (
              <GlassCard
                key={pillar.title}
                variant="dark"
                interactive
                style={{ padding: "1.85rem" }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "12px",
                    backgroundColor: "rgba(7, 135, 154, 0.2)",
                    color: "var(--brand-teal-light)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <ShieldCheck size={22} />
                </div>
                <h4
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    fontSize: "1.1rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  {pillar.title}
                </h4>
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "rgba(255, 255, 255, 0.7)",
                    lineHeight: "1.6",
                  }}
                >
                  {pillar.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </PageContainer>
      </Section>

      {/* ============================================================
          SECTION 07 — GROUP EXPERIENCE / JOURNEY (PHILOSOPHY TRACK)
          ============================================================ */}
      <Section
        theme="deepNavy"
        spacing="spacious"
        style={{ borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}
      >
        <PageContainer>
          <SectionHeading
            eyebrow="Group Philosophy"
            eyebrowColor="gold"
            title="The Euro Asia Pathway"
            titleHighlight="From Connection to Shared Progress"
            description="How our group creates enduring value across international borders through a structured five-stage engagement lifecycle."
            align="center"
          />

          <div className="ea-journey-track">
            <div className="ea-journey-node">
              <span className="ea-journey-step">01 • People</span>
              <h4
                style={{
                  fontFamily: "var(--font-display)",
                  color: "#FFFFFF",
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  marginBottom: "0.5rem",
                }}
              >
                Human-Centered Focus
              </h4>
              <p
                style={{
                  fontSize: "0.8125rem",
                  color: "rgba(255, 255, 255, 0.65)",
                  lineHeight: "1.55",
                }}
              >
                Centered around the individual aspirations of travelers, students, patients, and
                institutional partners.
              </p>
            </div>

            <div className="ea-journey-node">
              <span className="ea-journey-step">02 • Opportunity</span>
              <h4
                style={{
                  fontFamily: "var(--font-display)",
                  color: "#FFFFFF",
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  marginBottom: "0.5rem",
                }}
              >
                Cross-Border Access
              </h4>
              <p
                style={{
                  fontSize: "0.8125rem",
                  color: "rgba(255, 255, 255, 0.65)",
                  lineHeight: "1.55",
                }}
              >
                Identifying and opening strategic avenues between Asian and European markets.
              </p>
            </div>

            <div className="ea-journey-node">
              <span className="ea-journey-step">03 • Experience</span>
              <h4
                style={{
                  fontFamily: "var(--font-display)",
                  color: "#FFFFFF",
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  marginBottom: "0.5rem",
                }}
              >
                Service Execution
              </h4>
              <p
                style={{
                  fontSize: "0.8125rem",
                  color: "rgba(255, 255, 255, 0.65)",
                  lineHeight: "1.55",
                }}
              >
                Delivering world-class service on the ground with zero compromise on safety or quality.
              </p>
            </div>

            <div className="ea-journey-node">
              <span className="ea-journey-step">04 • Partnership</span>
              <h4
                style={{
                  fontFamily: "var(--font-display)",
                  color: "#FFFFFF",
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  marginBottom: "0.5rem",
                }}
              >
                Alliances & Trust
              </h4>
              <p
                style={{
                  fontSize: "0.8125rem",
                  color: "rgba(255, 255, 255, 0.65)",
                  lineHeight: "1.55",
                }}
              >
                Forging long-term collaborative alliances with certified operators, universities, and
                health networks.
              </p>
            </div>

            <div className="ea-journey-node">
              <span className="ea-journey-step">05 • Growth</span>
              <h4
                style={{
                  fontFamily: "var(--font-display)",
                  color: "#FFFFFF",
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  marginBottom: "0.5rem",
                }}
              >
                Enduring Impact
              </h4>
              <p
                style={{
                  fontSize: "0.8125rem",
                  color: "rgba(255, 255, 255, 0.65)",
                  lineHeight: "1.55",
                }}
              >
                Generating sustainable cultural, educational, and economic value that enriches global
                communities.
              </p>
            </div>
          </div>
        </PageContainer>
      </Section>

      {/* ============================================================
          SECTION 08 — BUSINESS SNAPSHOT (VERIFIED METRICS ONLY)
          ============================================================ */}
      <Section
        theme="dark"
        spacing="spacious"
        style={{ borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}
      >
        <PageContainer>
          <SectionHeading
            eyebrow="Verified Enterprise Baseline"
            title="Measured by Integrity & Proven Delivery"
            description="Our foundational metrics reflect established ground capability and focused multi-vertical stewardship without fabricated claims."
            align="center"
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "1.5rem",
            }}
          >
            <div
              className="ea-glass-lvl2"
              style={{
                padding: "2rem",
                borderRadius: "var(--radius-lg)",
                textAlign: "center",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
                  fontWeight: 800,
                  color: "var(--brand-gold)",
                  display: "block",
                  lineHeight: 1,
                  marginBottom: "0.5rem",
                }}
              >
                14+
              </span>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  color: "#FFFFFF",
                  display: "block",
                }}
              >
                Years of Tourism Leadership
              </span>
              <p
                style={{
                  fontSize: "0.8125rem",
                  color: "rgba(255, 255, 255, 0.65)",
                  marginTop: "0.5rem",
                  lineHeight: "1.5",
                }}
              >
                Verified Destination Management Company (DMC) operating across global frontiers.
              </p>
            </div>

            <div
              className="ea-glass-lvl2"
              style={{
                padding: "2rem",
                borderRadius: "var(--radius-lg)",
                textAlign: "center",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
                  fontWeight: 800,
                  color: "var(--brand-teal-light)",
                  display: "block",
                  lineHeight: 1,
                  marginBottom: "0.5rem",
                }}
              >
                3
              </span>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  color: "#FFFFFF",
                  display: "block",
                }}
              >
                Strategic Business Verticals
              </span>
              <p
                style={{
                  fontSize: "0.8125rem",
                  color: "rgba(255, 255, 255, 0.65)",
                  marginTop: "0.5rem",
                  lineHeight: "1.5",
                }}
              >
                Travel & Tourism, Education, and Healthcare operating under one governance framework.
              </p>
            </div>

            <div
              className="ea-glass-lvl2"
              style={{
                padding: "2rem",
                borderRadius: "var(--radius-lg)",
                textAlign: "center",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
                  fontWeight: 800,
                  color: "#FFFFFF",
                  display: "block",
                  lineHeight: 1,
                  marginBottom: "0.5rem",
                }}
              >
                6
              </span>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  color: "#FFFFFF",
                  display: "block",
                }}
              >
                Operational Gateway Desks
              </span>
              <p
                style={{
                  fontSize: "0.8125rem",
                  color: "rgba(255, 255, 255, 0.65)",
                  marginTop: "0.5rem",
                  lineHeight: "1.5",
                }}
              >
                Direct regional presence in the Netherlands, Hyderabad, Vietnam, Bali, Japan, and South Korea.
              </p>
            </div>

            <div
              className="ea-glass-lvl2"
              style={{
                padding: "2rem",
                borderRadius: "var(--radius-lg)",
                textAlign: "center",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
                  fontWeight: 800,
                  color: "var(--brand-teal-light)",
                  display: "block",
                  lineHeight: 1,
                  marginBottom: "0.5rem",
                }}
              >
                24/7
              </span>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  color: "#FFFFFF",
                  display: "block",
                }}
              >
                Destination Assistance
              </span>
              <p
                style={{
                  fontSize: "0.8125rem",
                  color: "rgba(255, 255, 255, 0.65)",
                  marginTop: "0.5rem",
                  lineHeight: "1.5",
                }}
              >
                Round-the-clock ground coordination for delegates, tour groups, and corporate partners.
              </p>
            </div>
          </div>
        </PageContainer>
      </Section>

      {/* ============================================================
          SECTION 09 — PARTNERS / COLLABORATION (CONCEPTUAL FRAMEWORK)
          ============================================================ */}
      <Section
        theme="deepNavy"
        spacing="spacious"
        style={{ borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}
      >
        <PageContainer>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "1.5rem",
              marginBottom: "3rem",
            }}
          >
            <div>
              <span className="eyebrow" style={{ marginBottom: "0.75rem" }}>
                Collaborative Ecosystem
              </span>
              <h2 className="text-h2" style={{ color: "#FFFFFF", lineHeight: "1.2" }}>
                Strategic Alliances Across Continents
              </h2>
            </div>
            <Button href="/partners/" variant="outline" size="sm">
              View Partnership Framework →
            </Button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.5rem",
              marginBottom: "3rem",
            }}
          >
            {PARTNER_ECOSYSTEM.categories.map((cat) => (
              <div
                key={cat.title}
                className="ea-glass-lvl2"
                style={{
                  padding: "1.85rem",
                  borderRadius: "var(--radius-lg)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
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
                        backgroundColor: "rgba(7, 135, 154, 0.2)",
                        color: "var(--brand-teal-light)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Handshake size={20} />
                    </div>
                    <span
                      style={{
                        fontSize: "0.6875rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        color: "rgba(255, 255, 255, 0.5)",
                      }}
                    >
                      {cat.scope}
                    </span>
                  </div>

                  <h4
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      fontSize: "1.05rem",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {cat.title}
                  </h4>
                  <p
                    style={{
                      fontSize: "0.8125rem",
                      color: "rgba(255, 255, 255, 0.65)",
                      lineHeight: "1.55",
                    }}
                  >
                    {cat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div
            className="ea-glass-lvl2"
            style={{
              padding: "2rem 2.5rem",
              borderRadius: "var(--radius-lg)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1.5rem",
            }}
          >
            <div>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  color: "#FFFFFF",
                  fontSize: "1.2rem",
                  marginBottom: "0.25rem",
                }}
              >
                Interested in Collaborating with Euro Asia Group?
              </h3>
              <p
                style={{
                  fontSize: "0.875rem",
                  color: "rgba(255, 255, 255, 0.7)",
                  margin: 0,
                }}
              >
                We welcome verified hospitality vendors, fleet operators, and institutional liaisons.
              </p>
            </div>
            <Button href="/contact/" variant="gold" size="md">
              Propose Institutional Partnership
            </Button>
          </div>
        </PageContainer>
      </Section>

      {/* ============================================================
          SECTION 10 — FINAL CTA (CONVERSION EXPERIENCE)
          ============================================================ */}
      <Section
        theme="gradient"
        spacing="spacious"
        style={{ borderTop: "1px solid rgba(255, 255, 255, 0.1)" }}
      >
        <PageContainer>
          <div
            className="ea-glass-lvl3"
            style={{
              padding: "4rem 2rem",
              textAlign: "center",
              maxWidth: "880px",
              margin: "0 auto",
              borderRadius: "var(--radius-xl)",
            }}
          >
            <span className="eyebrow eyebrow-gold" style={{ marginBottom: "1rem" }}>
              Begin Strategic Engagement
            </span>
            <h2
              className="text-h2"
              style={{
                color: "#FFFFFF",
                marginBottom: "1.25rem",
                lineHeight: "1.2",
              }}
            >
              Let&apos;s build the next opportunity together.
            </h2>
            <p
              className="text-body-lg"
              style={{
                color: "rgba(255, 255, 255, 0.8)",
                maxWidth: "620px",
                margin: "0 auto 2.5rem auto",
                lineHeight: "1.65",
              }}
            >
              Whether you are commissioning destination management services, exploring educational
              initiatives, or seeking healthcare collaboration, Euro Asia Group is your trusted partner.
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "center",
                gap: "1rem",
              }}
            >
              <MagneticButton href="/enquire/" variant="gold" size="lg">
                Enquire Now
              </MagneticButton>
              <Button href="#verticals-section" variant="primary" size="lg">
                Explore Our Businesses
              </Button>
              <Button href="/contact/" variant="outline" size="lg">
                Contact Corporate Desk
              </Button>
            </div>
          </div>
        </PageContainer>
      </Section>
    </PageTransition>
  );
}
