"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Compass, MapPin } from "lucide-react";
import { PUBLISHED_PACKAGES } from "@/data/packages";

interface PackagesMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export function PackagesMenu({
  isOpen,
  onClose,
  onMouseEnter,
  onMouseLeave,
}: PackagesMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      role="region"
      aria-label="Travel Packages Menu"
      className="ea-mega-menu-wrapper"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="ea-container">
        <div
          className="ea-mega-menu"
          style={{
            backgroundColor: "var(--color-navy-deep, #030B24)",
            background: "var(--color-navy-deep, #030B24)",
            opacity: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
              marginBottom: "1.15rem",
              flexWrap: "wrap",
            }}
          >
            <div>
              <span className="eyebrow" style={{ fontSize: "0.6875rem" }}>
                Euro Asia Travel &amp; Events DMC
              </span>
              <h4
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "0.9375rem",
                  fontWeight: 700,
                  color: "#FFFFFF",
                  marginTop: "0.2rem",
                }}
              >
                Curated International Travel Packages
              </h4>
            </div>

            <Link
              href="/packages/"
              onClick={onClose}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.45rem",
                padding: "0.5rem 0.95rem",
                borderRadius: "9999px",
                backgroundColor: "rgba(245, 166, 35, 0.14)",
                border: "1px solid rgba(245, 166, 35, 0.4)",
                color: "var(--brand-gold)",
                fontFamily: "var(--font-display)",
                fontSize: "0.75rem",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              <Compass size={14} />
              <span>View All Packages</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: "0.85rem",
            }}
          >
            {PUBLISHED_PACKAGES.map((pkg) => (
              <Link
                key={pkg.slug}
                href={`/packages/${pkg.slug}/`}
                onClick={onClose}
                style={{
                  padding: "1rem 1.1rem",
                  borderRadius: "12px",
                  backgroundColor: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "0.65rem",
                  textDecoration: "none",
                  transition: "all 200ms ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.08)";
                  e.currentTarget.style.borderColor = "rgba(7, 135, 154, 0.45)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.03)";
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "0.5rem",
                      marginBottom: "0.4rem",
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
                        letterSpacing: "0.06em",
                        color: "var(--brand-teal-light)",
                      }}
                    >
                      <MapPin size={11} />
                      {pkg.country}
                    </span>
                  </div>

                  <h5
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      fontSize: "0.9rem",
                      marginBottom: "0.25rem",
                    }}
                  >
                    {pkg.title}
                  </h5>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: "0.75rem",
                    color: "rgba(255, 255, 255, 0.65)",
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                    <Calendar size={12} style={{ color: "var(--brand-gold)" }} />
                    {pkg.duration}
                  </span>
                  <span style={{ color: "#FFFFFF", fontWeight: 600 }}>{pkg.startingPrice}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
