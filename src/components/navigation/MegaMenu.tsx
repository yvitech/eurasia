"use client";

import React from "react";
import Link from "next/link";
import { Compass, GraduationCap, HeartPulse, ArrowRight } from "lucide-react";
import { BUSINESS_VERTICALS } from "@/data/verticals";

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export function MegaMenu({
  isOpen,
  onClose,
  onMouseEnter,
  onMouseLeave,
}: MegaMenuProps) {
  if (!isOpen) return null;

  const iconMap = {
    Compass: Compass,
    GraduationCap: GraduationCap,
    HeartPulse: HeartPulse,
  };

  return (
    <div
      role="region"
      aria-label="Business Verticals Menu"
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
            paddingBottom: "1rem",
            marginBottom: "1rem",
            borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          <div>
            <span className="eyebrow" style={{ fontSize: "0.6875rem" }}>
              Euro Asia Group Portfolio
            </span>
            <h4
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "0.875rem",
                fontWeight: 700,
                color: "#FFFFFF",
                marginTop: "0.2rem",
              }}
            >
              Core Business Verticals
            </h4>
          </div>
          <Link
            href="/business-verticals/"
            onClick={onClose}
            style={{
              fontSize: "0.75rem",
              fontFamily: "var(--font-display)",
              color: "var(--brand-teal-light)",
              display: "flex",
              alignItems: "center",
              gap: "0.25rem",
              textDecoration: "none",
            }}
          >
            <span>Overview</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1rem",
          }}
        >
          {BUSINESS_VERTICALS.map((vertical) => {
            const Icon = iconMap[vertical.iconName] || Compass;
            const isVerified = vertical.verifiedStatus === "active";

            return (
              <Link
                key={vertical.id}
                href={vertical.href}
                onClick={onClose}
                style={{
                  padding: "1.25rem",
                  borderRadius: "14px",
                  backgroundColor: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  textDecoration: "none",
                  transition: "all 200ms ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.08)";
                  e.currentTarget.style.borderColor = "rgba(7, 135, 154, 0.4)";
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
                      marginBottom: "0.85rem",
                    }}
                  >
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 10,
                        backgroundColor: vertical.accentGlow,
                        color: vertical.accentColor,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon size={19} />
                    </div>
                    {isVerified ? (
                      <span
                        style={{
                          fontSize: "0.625rem",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          padding: "0.2rem 0.55rem",
                          borderRadius: 9999,
                          backgroundColor: "rgba(7, 135, 154, 0.2)",
                          color: "var(--brand-teal-light)",
                          border: "1px solid rgba(7, 135, 154, 0.4)",
                        }}
                      >
                        Active DMC
                      </span>
                    ) : (
                      <span
                        style={{
                          fontSize: "0.625rem",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          padding: "0.2rem 0.55rem",
                          borderRadius: 9999,
                          backgroundColor: "rgba(255, 255, 255, 0.08)",
                          color: "rgba(255, 255, 255, 0.6)",
                          border: "1px solid rgba(255, 255, 255, 0.12)",
                        }}
                      >
                        Preview
                      </span>
                    )}
                  </div>

                  <h5
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      fontSize: "0.9375rem",
                      marginBottom: "0.35rem",
                    }}
                  >
                    {vertical.title}
                  </h5>
                  <p
                    style={{
                      fontSize: "0.75rem",
                      color: "rgba(255, 255, 255, 0.65)",
                      lineHeight: 1.45,
                    }}
                  >
                    {vertical.tagline}
                  </p>
                </div>

                <div
                  style={{
                    marginTop: "1rem",
                    paddingTop: "0.65rem",
                    borderTop: "1px solid rgba(255, 255, 255, 0.06)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: "0.75rem",
                    color: "rgba(255, 255, 255, 0.6)",
                    fontWeight: 600,
                  }}
                >
                  <span>Explore Vertical</span>
                  <ArrowRight size={13} style={{ color: "var(--brand-teal-light)" }} />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  </div>
);
}
