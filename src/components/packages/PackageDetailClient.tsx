"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  FileText,
  MapPin,
  Plane,
  Users,
  XCircle,
} from "lucide-react";
import { TravelPackage } from "@/data/packages";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { PackageEnquiryForm } from "@/components/packages/PackageEnquiryForm";
import { Button } from "@/components/ui/Button";

interface PackageDetailClientProps {
  pkg: TravelPackage;
}

export function PackageDetailClient({ pkg }: PackageDetailClientProps) {
  return (
    <>
      {/* 1. DESTINATION HERO IMAGE & HEADER SUMMARY */}
      <section className="ea-pkg-hero" aria-label={pkg.title}>
        <div className="ea-pkg-hero__bg">
          <Image
            src={pkg.heroImage}
            alt={pkg.imageAlt}
            fill
            priority
            sizes="100vw"
            className="ea-pkg-hero__img"
          />
        </div>
        <div className="ea-pkg-hero__overlay" aria-hidden="true" />

        <div className="ea-pkg-hero__content">
          <PageContainer>
            <div style={{ marginBottom: "1.25rem" }}>
              <Link
                href="/packages/"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  fontSize: "0.8125rem",
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  color: "rgba(255, 255, 255, 0.8)",
                  textDecoration: "none",
                }}
              >
                <ArrowLeft size={14} />
                <span>Back to All Travel Packages</span>
              </Link>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "0.75rem",
                marginBottom: "0.9rem",
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.35rem",
                  fontSize: "0.75rem",
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--brand-teal-light)",
                }}
              >
                <MapPin size={14} />
                {pkg.destination}
              </span>
            </div>

            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.1rem, 4.4vw, 3.6rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                color: "#FFFFFF",
                letterSpacing: "-0.02em",
                marginBottom: "0.75rem",
                maxWidth: "820px",
              }}
            >
              {pkg.title}
            </h1>

            <p
              style={{
                fontSize: "clamp(1rem, 1.6vw, 1.18rem)",
                color: "rgba(255, 255, 255, 0.85)",
                maxWidth: "680px",
                lineHeight: 1.55,
                marginBottom: "1.75rem",
              }}
            >
              {pkg.subtitle}
            </p>

            {/* Quick Mobile / Above-the-Fold Action */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.9rem" }}>
              <Button
                href="#package-enquiry"
                variant="gold"
                size="lg"
                icon={<ArrowRight size={16} />}
              >
                Enquire Now
              </Button>
              <Button href="#itinerary" variant="outline" size="lg">
                View Itinerary &amp; Inclusions
              </Button>
            </div>
          </PageContainer>
        </div>
      </section>

      {/* MAIN DETAIL BODY + STICKY DESKTOP ENQUIRY SIDEBAR */}
      <Section theme="dark" spacing="spacious">
        <PageContainer>
          <div className="ea-pkg-detail-layout">
            {/* LEFT COLUMN: STRUCTURED PACKAGE DETAILS */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              {/* 2-6. KEY FACTS GRID */}
              <div className="ea-pkg-meta-grid">
                <div className="ea-pkg-meta-item">
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      fontSize: "0.6875rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: "rgba(255, 255, 255, 0.55)",
                      marginBottom: "0.35rem",
                    }}
                  >
                    <Clock size={13} style={{ color: "var(--brand-gold)" }} />
                    Duration
                  </span>
                  <div style={{ fontWeight: 700, color: "#FFFFFF", fontSize: "0.95rem" }}>
                    {pkg.duration}
                  </div>
                </div>

                <div className="ea-pkg-meta-item">
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      fontSize: "0.6875rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: "rgba(255, 255, 255, 0.55)",
                      marginBottom: "0.35rem",
                    }}
                  >
                    <MapPin size={13} style={{ color: "var(--brand-teal-light)" }} />
                    Destination
                  </span>
                  <div style={{ fontWeight: 700, color: "#FFFFFF", fontSize: "0.92rem" }}>
                    {pkg.destination}
                  </div>
                </div>

                {pkg.minGroupSize && (
                  <div className="ea-pkg-meta-item">
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        fontSize: "0.6875rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        color: "rgba(255, 255, 255, 0.55)",
                        marginBottom: "0.35rem",
                      }}
                    >
                      <Users size={13} style={{ color: "var(--brand-gold)" }} />
                      Group Requirement
                    </span>
                    <div style={{ fontWeight: 700, color: "#FFFFFF", fontSize: "0.92rem" }}>
                      {pkg.minGroupSize}
                    </div>
                  </div>
                )}
              </div>

              {/* 6. PRICE INFORMATION */}
              <div className="ea-pkg-panel">
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "baseline",
                    justifyContent: "space-between",
                    gap: "0.75rem",
                    marginBottom: "1rem",
                  }}
                >
                  <div>
                    <span className="eyebrow eyebrow-gold" style={{ marginBottom: "0.35rem" }}>
                      PRICE INFORMATION
                    </span>
                    <h2
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.5rem",
                        fontWeight: 800,
                        color: "var(--brand-gold)",
                      }}
                    >
                      {pkg.startingPrice}
                    </h2>
                  </div>
                </div>

                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "rgba(255, 255, 255, 0.72)",
                    marginBottom: pkg.pricingTiers?.length ? "1.1rem" : 0,
                  }}
                >
                  {pkg.priceNote}
                </p>

                {pkg.pricingTiers && pkg.pricingTiers.length > 0 && (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                      gap: "0.75rem",
                    }}
                  >
                    {pkg.pricingTiers.map((tier) => (
                      <div
                        key={tier.label}
                        style={{
                          padding: "0.8rem 1rem",
                          borderRadius: "10px",
                          backgroundColor: "rgba(255, 255, 255, 0.03)",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "0.2rem",
                        }}
                      >
                        <span style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.65)" }}>
                          {tier.label}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "1rem",
                            fontWeight: 700,
                            color: "#FFFFFF",
                          }}
                        >
                          {tier.price}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {pkg.optionalAddons && pkg.optionalAddons.length > 0 && (
                  <div style={{ marginTop: "0.9rem", fontSize: "0.875rem", color: "var(--brand-teal-light)" }}>
                    {pkg.optionalAddons.join(" • ")}
                  </div>
                )}

                {pkg.departureCities && pkg.departureCities.length > 0 && (
                  <div
                    style={{
                      marginTop: "1rem",
                      paddingTop: "0.9rem",
                      borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                      fontSize: "0.875rem",
                      color: "rgba(255, 255, 255, 0.82)",
                    }}
                  >
                    <strong style={{ color: "#FFFFFF" }}>Departure Cities:</strong>{" "}
                    {pkg.departureCities.join(", ")}
                  </div>
                )}
              </div>

              {/* 7. PACKAGE OVERVIEW */}
              <div className="ea-pkg-panel">
                <span className="eyebrow" style={{ marginBottom: "0.4rem" }}>
                  OVERVIEW
                </span>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.35rem",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    marginBottom: "0.85rem",
                  }}
                >
                  Journey Overview
                </h2>
                <p
                  style={{
                    fontSize: "0.95rem",
                    color: "rgba(255, 255, 255, 0.8)",
                    lineHeight: 1.7,
                  }}
                >
                  {pkg.overview}
                </p>

                {pkg.stayBreakdown && pkg.stayBreakdown.length > 0 && (
                  <div
                    style={{
                      marginTop: "1.15rem",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "0.55rem",
                    }}
                  >
                    {pkg.stayBreakdown.map((stay) => (
                      <span
                        key={stay}
                        style={{
                          padding: "0.35rem 0.75rem",
                          borderRadius: "6px",
                          backgroundColor: "rgba(7, 135, 154, 0.14)",
                          border: "1px solid rgba(7, 135, 154, 0.32)",
                          color: "var(--brand-teal-light)",
                          fontSize: "0.8125rem",
                          fontWeight: 600,
                        }}
                      >
                        {stay}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {pkg.gallery && pkg.gallery.length > 0 && (
                <div className="ea-pkg-panel">
                  <span className="eyebrow eyebrow-gold" style={{ marginBottom: "0.4rem" }}>
                    EXPERIENCE GALLERY
                  </span>
                  <h2
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.35rem",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      marginBottom: "1rem",
                    }}
                  >
                    Destination Highlights
                  </h2>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
                      gap: "0.9rem",
                    }}
                  >
                    {pkg.gallery.map((imgSrc, idx) => (
                      <div
                        key={imgSrc}
                        style={{
                          position: "relative",
                          aspectRatio: "16 / 10",
                          borderRadius: "10px",
                          overflow: "hidden",
                          border: "1px solid rgba(255, 255, 255, 0.1)",
                        }}
                      >
                        <Image
                          src={imgSrc}
                          alt={`${pkg.title} highlight ${idx + 1}`}
                          fill
                          loading="lazy"
                          sizes="(max-width: 768px) 100vw, 280px"
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 8. DAY-WISE ITINERARY */}
              <div id="itinerary" className="ea-pkg-panel">
                <span className="eyebrow eyebrow-gold" style={{ marginBottom: "0.4rem" }}>
                  SCHEDULE
                </span>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.35rem",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    marginBottom: "1rem",
                  }}
                >
                  Day-Wise Itinerary
                </h2>

                {pkg.itinerary.length > 0 ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                    {pkg.itinerary.map((day) => (
                      <div
                        key={day.day}
                        style={{
                          padding: "1.05rem 1.15rem",
                          borderRadius: "10px",
                          backgroundColor: "rgba(255, 255, 255, 0.025)",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "center",
                            gap: "0.6rem",
                            marginBottom: "0.45rem",
                          }}
                        >
                          <span
                            style={{
                              padding: "0.2rem 0.55rem",
                              borderRadius: "6px",
                              backgroundColor: "rgba(245, 166, 35, 0.16)",
                              color: "var(--brand-gold)",
                              fontFamily: "var(--font-display)",
                              fontSize: "0.75rem",
                              fontWeight: 700,
                            }}
                          >
                            {day.day}
                          </span>
                          <h3
                            style={{
                              fontFamily: "var(--font-display)",
                              fontSize: "1rem",
                              fontWeight: 700,
                              color: "#FFFFFF",
                              margin: 0,
                            }}
                          >
                            {day.title}
                          </h3>
                        </div>

                        <ul
                          style={{
                            paddingLeft: "1.15rem",
                            margin: 0,
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.3rem",
                            fontSize: "0.875rem",
                            color: "rgba(255, 255, 255, 0.78)",
                            lineHeight: 1.55,
                          }}
                        >
                          {day.activities.map((activity) => (
                            <li key={activity}>{activity}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div
                    style={{
                      padding: "1.15rem",
                      borderRadius: "10px",
                      backgroundColor: "rgba(255, 255, 255, 0.03)",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      fontSize: "0.9rem",
                      color: "rgba(255, 255, 255, 0.78)",
                      lineHeight: 1.6,
                    }}
                  >
                    Detailed day-by-day sequence is not itemized in the source brief.{" "}
                    <strong style={{ color: "#FFFFFF" }}>Contact us for details</strong> and our
                    travel desk will share the complete day-wise program.
                  </div>
                )}
              </div>

              {/* 9 & 10. INCLUSIONS & CONFIRMED EXCLUSIONS */}
              <div className="ea-pkg-panel">
                <span className="eyebrow" style={{ marginBottom: "0.4rem" }}>
                  WHAT IS COVERED
                </span>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.35rem",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    marginBottom: "1rem",
                  }}
                >
                  Package Inclusions
                </h2>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                    gap: "0.65rem",
                  }}
                >
                  {pkg.inclusions.map((item) => (
                    <div
                      key={item}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.55rem",
                        fontSize: "0.875rem",
                        color: "rgba(255, 255, 255, 0.86)",
                        lineHeight: 1.5,
                      }}
                    >
                      <CheckCircle2
                        size={16}
                        style={{ color: "var(--brand-teal-light)", flexShrink: 0, marginTop: "0.15rem" }}
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {pkg.exclusions && pkg.exclusions.length > 0 && (
                  <div
                    style={{
                      marginTop: "1.65rem",
                      paddingTop: "1.35rem",
                      borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.1rem",
                        fontWeight: 700,
                        color: "#FFFFFF",
                        marginBottom: "0.85rem",
                      }}
                    >
                      Package Exclusions
                    </h3>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                        gap: "0.6rem",
                      }}
                    >
                      {pkg.exclusions.map((item) => (
                        <div
                          key={item}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "0.55rem",
                            fontSize: "0.875rem",
                            color: "rgba(255, 255, 255, 0.74)",
                            lineHeight: 1.5,
                          }}
                        >
                          <XCircle
                            size={16}
                            style={{ color: "var(--brand-gold)", flexShrink: 0, marginTop: "0.15rem" }}
                          />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 11 & 12. ACCOMMODATION & TRANSPORTATION */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                  gap: "1.5rem",
                }}
              >
                <div className="ea-pkg-panel">
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.55rem",
                      marginBottom: "0.85rem",
                    }}
                  >
                    <Building2 size={18} style={{ color: "var(--brand-teal-light)" }} />
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.1rem",
                        fontWeight: 700,
                        color: "#FFFFFF",
                        margin: 0,
                      }}
                    >
                      Accommodation
                    </h3>
                  </div>

                  {pkg.hotels && pkg.hotels.length > 0 ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                      {pkg.hotels.map((hotel) => (
                        <div
                          key={`${hotel.city}-${hotel.name}`}
                          style={{
                            padding: "0.75rem 0.9rem",
                            borderRadius: "8px",
                            backgroundColor: "rgba(255, 255, 255, 0.03)",
                            border: "1px solid rgba(255, 255, 255, 0.08)",
                            fontSize: "0.875rem",
                          }}
                        >
                          <div style={{ fontWeight: 700, color: "#FFFFFF" }}>{hotel.name}</div>
                          <div style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.65)", marginTop: "0.2rem" }}>
                            {[hotel.city, hotel.nights, hotel.category, hotel.mealPlan]
                              .filter(Boolean)
                              .join(" • ")}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p style={{ fontSize: "0.875rem", color: "rgba(255, 255, 255, 0.78)", lineHeight: 1.6 }}>
                      {pkg.accommodationNote || "Contact us for confirmed hotel details."}
                    </p>
                  )}
                </div>

                <div className="ea-pkg-panel">
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.55rem",
                      marginBottom: "0.85rem",
                    }}
                  >
                    <Plane size={18} style={{ color: "var(--brand-gold)" }} />
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.1rem",
                        fontWeight: 700,
                        color: "#FFFFFF",
                        margin: 0,
                      }}
                    >
                      Transportation
                    </h3>
                  </div>
                  <p style={{ fontSize: "0.875rem", color: "rgba(255, 255, 255, 0.8)", lineHeight: 1.65 }}>
                    {pkg.transportation}
                  </p>
                </div>
              </div>

              {/* 13 & 14. IMPORTANT TRAVEL INFO & TERMS */}
              <div className="ea-pkg-panel">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.55rem",
                    marginBottom: "0.85rem",
                  }}
                >
                  <AlertCircle size={18} style={{ color: "var(--brand-gold)" }} />
                  <h2
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.2rem",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      margin: 0,
                    }}
                  >
                    Important Travel Information
                  </h2>
                </div>
                <ul
                  style={{
                    paddingLeft: "1.15rem",
                    margin: "0 0 1.5rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.45rem",
                    fontSize: "0.875rem",
                    color: "rgba(255, 255, 255, 0.8)",
                    lineHeight: 1.6,
                  }}
                >
                  {pkg.importantInfo.map((info) => (
                    <li key={info}>{info}</li>
                  ))}
                </ul>

                <div
                  style={{
                    paddingTop: "1.25rem",
                    borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.55rem",
                      marginBottom: "0.75rem",
                    }}
                  >
                    <FileText size={17} style={{ color: "var(--brand-teal-light)" }} />
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.1rem",
                        fontWeight: 700,
                        color: "#FFFFFF",
                        margin: 0,
                      }}
                    >
                      Terms &amp; Conditions
                    </h3>
                  </div>
                  <ul
                    style={{
                      paddingLeft: "1.15rem",
                      margin: 0,
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.4rem",
                      fontSize: "0.85rem",
                      color: "rgba(255, 255, 255, 0.72)",
                      lineHeight: 1.6,
                    }}
                  >
                    {pkg.terms.map((term) => (
                      <li key={term}>{term}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* 15. RIGHT COLUMN: STICKY ENQUIRY SIDEBAR */}
            <aside id="package-enquiry" className="ea-pkg-sticky-sidebar">
              <PackageEnquiryForm
                defaultPackageTitle={pkg.title}
                lockPackage
                heading={`Enquire: ${pkg.title}`}
                subheading="Request live seat/room availability, updated fare confirmation, and tailored departure options."
              />
            </aside>
          </div>
        </PageContainer>
      </Section>
    </>
  );
}
