"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { MapPin, ArrowRight, X } from "lucide-react";
import {
  DESTINATION_TILES,
  PACKAGE_CATEGORIES,
  PUBLISHED_PACKAGES,
  type PackageCategory,
  type TravelPackage,
} from "@/data/packages";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { PackageCard } from "@/components/packages/PackageCard";
import { PackageEnquiryForm } from "@/components/packages/PackageEnquiryForm";
import { WhyTravelEuroAsia } from "@/components/packages/WhyTravelEuroAsia";
import { Button } from "@/components/ui/Button";
import { SlideUp } from "@/components/animation/Reveal";

export function PackagesCatalogSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All Packages" | PackageCategory
  >("All Packages");
  const [selectedDestination, setSelectedDestination] = useState<string | null>(
    null
  );
  const [enquiryPackageTitle, setEnquiryPackageTitle] = useState<string>("");

  const filteredPackages = useMemo(() => {
    return PUBLISHED_PACKAGES.filter((pkg) => {
      const categoryMatch =
        selectedCategory === "All Packages" ||
        pkg.categories.includes(selectedCategory);

      const destinationMatch =
        !selectedDestination || pkg.region === selectedDestination;

      return categoryMatch && destinationMatch;
    });
  }, [selectedCategory, selectedDestination]);

  const handleEnquireClick = (pkg: TravelPackage) => {
    setEnquiryPackageTitle(pkg.title);
    const el = document.getElementById("plan-your-trip");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleDestinationSelect = (region: string, hasPackages: boolean) => {
    if (!hasPackages) {
      setEnquiryPackageTitle(
        "Custom International Holiday / Bulgaria & Romania"
      );
      const el = document.getElementById("plan-your-trip");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    setSelectedCategory("All Packages");
    setSelectedDestination((prev) => (prev === region ? null : region));
    const el = document.getElementById("featured-packages");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* B & D. FEATURED PACKAGES + CATEGORY FILTERS */}
      <Section id="featured-packages" theme="dark" spacing="spacious">
        <PageContainer>
          <SectionHeading
            eyebrow="CURATED HOLIDAYS"
            eyebrowColor="gold"
            title="Featured Travel"
            titleHighlight="Packages"
            description="Thoughtfully planned departures and private-group programs backed by Euro Asia's ground operations across Asia and Europe."
          />

          <div className="ea-pkg-filter-bar">
            <div className="ea-pkg-filter-pills" role="tablist" aria-label="Package categories">
              {PACKAGE_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`ea-pkg-filter-pill ${
                      isActive ? "ea-pkg-filter-pill--active" : ""
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {selectedDestination && (
              <button
                type="button"
                onClick={() => setSelectedDestination(null)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  padding: "0.45rem 0.85rem",
                  borderRadius: "8px",
                  backgroundColor: "rgba(7, 135, 154, 0.16)",
                  border: "1px solid rgba(7, 135, 154, 0.4)",
                  color: "var(--brand-teal-light)",
                  fontSize: "0.8125rem",
                  fontWeight: 600,
                }}
              >
                <span>Destination: {selectedDestination}</span>
                <X size={14} />
              </button>
            )}
          </div>

          {filteredPackages.length > 0 ? (
            <div className="ea-pkg-grid">
              {filteredPackages.map((pkg, idx) => (
                <SlideUp key={pkg.slug} delay={Math.min(idx * 0.06, 0.24)}>
                  <PackageCard pkg={pkg} onEnquire={handleEnquireClick} />
                </SlideUp>
              ))}
            </div>
          ) : (
            <div className="ea-pkg-panel" style={{ textAlign: "center", padding: "3rem 1.5rem" }}>
              <p style={{ color: "rgba(255, 255, 255, 0.78)", marginBottom: "1rem" }}>
                No packages match the selected filter combination right now.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setSelectedCategory("All Packages");
                  setSelectedDestination(null);
                }}
              >
                Reset Filters
              </Button>
            </div>
          )}

          <p
            style={{
              marginTop: "2rem",
              fontSize: "0.8125rem",
              color: "rgba(255, 255, 255, 0.56)",
              lineHeight: 1.6,
            }}
          >
            Note: Displayed fares represent historical advertised package rates. Final pricing
            and room availability are confirmed upon enquiry.
          </p>
        </PageContainer>
      </Section>

      {/* C. EXPLORE BY DESTINATION */}
      <Section
        id="explore-destinations"
        theme="deepNavy"
        spacing="spacious"
        style={{ borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}
      >
        <PageContainer>
          <SectionHeading
            eyebrow="DESTINATIONS"
            eyebrowColor="teal"
            title="Explore by"
            titleHighlight="Destination"
            description="Select a region to filter available departures or request a custom itinerary with our destination specialists."
          />

          <div className="ea-dest-grid">
            {DESTINATION_TILES.map((tile, idx) => {
              const isSelected = selectedDestination === tile.filterKey;
              const hasLivePackages = PUBLISHED_PACKAGES.some(
                (pkg) => pkg.region === tile.filterKey
              );
              return (
                <SlideUp key={tile.id} delay={Math.min(idx * 0.06, 0.24)}>
                  <button
                    type="button"
                    onClick={() =>
                      handleDestinationSelect(tile.filterKey, hasLivePackages)
                    }
                    className="ea-dest-tile ea-w-full"
                    style={{
                      borderColor: isSelected ? "var(--brand-gold)" : undefined,
                    }}
                  >
                    <Image
                      src={tile.image}
                      alt={tile.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="ea-dest-tile__img"
                    />
                    <div className="ea-dest-tile__overlay" aria-hidden="true" />
                    <div className="ea-dest-tile__content">
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          marginBottom: "0.3rem",
                        }}
                      >
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.3rem",
                            fontSize: "0.6875rem",
                            fontWeight: 700,
                            textTransform: "uppercase",
                            letterSpacing: "0.08em",
                            color: "var(--brand-teal-light)",
                          }}
                        >
                          <MapPin size={11} />
                          {tile.countryLabel}
                        </span>
                        {!hasLivePackages && (
                          <span
                            style={{
                              fontSize: "0.625rem",
                              fontWeight: 700,
                              textTransform: "uppercase",
                              padding: "0.18rem 0.5rem",
                              borderRadius: "6px",
                              backgroundColor: "rgba(245, 166, 35, 0.16)",
                              color: "var(--brand-gold)",
                              border: "1px solid rgba(245, 166, 35, 0.35)",
                            }}
                          >
                            On Request
                          </span>
                        )}
                      </div>

                      <h3
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "1.35rem",
                          fontWeight: 700,
                          color: "#FFFFFF",
                          marginBottom: "0.2rem",
                        }}
                      >
                        {tile.name === "Romania" ? "Bulgaria & Romania" : tile.name}
                      </h3>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "0.5rem",
                          fontSize: "0.8125rem",
                          color: "rgba(255, 255, 255, 0.78)",
                        }}
                      >
                        <span>{tile.tagline}</span>
                        <ArrowRight size={15} style={{ color: "var(--brand-gold)", flexShrink: 0 }} />
                      </div>
                    </div>
                  </button>
                </SlideUp>
              );
            })}
          </div>
        </PageContainer>
      </Section>

      {/* E. WHY TRAVEL WITH EURO ASIA */}
      <WhyTravelEuroAsia />

      {/* F. ENQUIRY CTA & FORM */}
      <Section
        id="plan-your-trip"
        theme="deepNavy"
        spacing="spacious"
        style={{ borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}
      >
        <PageContainer>
          <div className="ea-pkg-detail-layout">
            <div>
              <span className="eyebrow eyebrow-gold" style={{ marginBottom: "0.85rem" }}>
                BESPOKE CONSULTATION
              </span>
              <h2
                className="text-h2"
                style={{ color: "#FFFFFF", lineHeight: 1.15, marginBottom: "1rem" }}
              >
                Your Next Journey{" "}
                <span className="text-gradient-gold">Starts Here</span>
              </h2>
              <p
                className="text-body-lg"
                style={{
                  color: "rgba(255, 255, 255, 0.76)",
                  maxWidth: "540px",
                  marginBottom: "2rem",
                }}
              >
                Speak with Euro Asia Travel &amp; Events DMC for confirmed seasonal departures,
                tailored group pricing, or customized multi-city holidays across Asia, the Middle East,
                and Europe.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
                <Button href="/enquire/" variant="outline" size="md">
                  Open Corporate Enquiry Page
                </Button>
                <Button href="/contact/" variant="ghost" size="md">
                  View Regional Offices →
                </Button>
              </div>
            </div>

            <PackageEnquiryForm
              key={enquiryPackageTitle || "default"}
              defaultPackageTitle={enquiryPackageTitle}
              heading="Plan Your Trip"
              subheading="Share your group size and preferred package for a prompt callback from our travel desk."
            />
          </div>
        </PageContainer>
      </Section>
    </>
  );
}
