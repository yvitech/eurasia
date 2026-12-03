"use client";

import React from "react";
import { OfficeLocation } from "@/data/locations";
import { GoogleMapEmbed } from "@/components/locations/GoogleMapEmbed";
import { MapPin, Phone } from "lucide-react";

export interface LocationCardProps {
  location: OfficeLocation;
}

export function LocationCard({ location }: LocationCardProps) {
  return (
    <div
      style={{
        borderRadius: "24px",
        backgroundColor: "rgba(9, 17, 46, 0.72)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        padding: "clamp(1.25rem, 2.5vw, 1.75rem)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: "1.25rem",
        boxShadow: "0 20px 48px rgba(0, 0, 0, 0.45)",
        transition:
          "border-color 300ms ease, box-shadow 300ms ease, transform 300ms ease",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(7, 135, 154, 0.45)";
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow =
          "0 24px 54px rgba(0, 0, 0, 0.55), 0 0 24px rgba(7, 135, 154, 0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.1)";
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 20px 48px rgba(0, 0, 0, 0.45)";
      }}
    >
      {/* Top Header: Number, Location Name, Region Badge */}
      <div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "0.5rem",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.25rem",
              fontWeight: 800,
              color: "var(--brand-gold)",
              letterSpacing: "0.04em",
            }}
          >
            {location.number}
          </span>
          <span
            style={{
              fontSize: "0.6875rem",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              color: "var(--brand-teal-light)",
              backgroundColor: "rgba(7, 135, 154, 0.14)",
              border: "1px solid rgba(7, 135, 154, 0.28)",
              padding: "0.2rem 0.6rem",
              borderRadius: "9999px",
            }}
          >
            {location.region}
          </span>
        </div>

        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.35rem, 2vw, 1.65rem)",
            fontWeight: 800,
            color: "#FFFFFF",
            letterSpacing: "-0.01em",
            margin: 0,
            textTransform: "uppercase",
          }}
        >
          {location.name}
        </h3>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.35rem",
            fontSize: "0.8125rem",
            color: "rgba(255, 255, 255, 0.65)",
            marginTop: "0.25rem",
          }}
        >
          <MapPin size={13} style={{ color: "var(--brand-teal-light)" }} />
          <span>
            {location.city}, {location.country}
          </span>
        </div>
      </div>

      {/* Google Map Frame */}
      <div
        style={{
          width: "100%",
          height: "clamp(260px, 32vh, 320px)",
          borderRadius: "18px",
          overflow: "hidden",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          backgroundColor: "#030718",
          position: "relative",
          zIndex: 0,
        }}
      >
        <GoogleMapEmbed src={location.mapEmbedUrl} title={location.mapTitle} />
      </div>

      {/* Address Details Block */}
      <div
        style={{
          paddingTop: "0.75rem",
          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        <div
          style={{
            fontSize: "0.75rem",
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "var(--brand-gold)",
            marginBottom: "0.45rem",
          }}
        >
          {location.officeTitle}
        </div>

        <address
          style={{
            fontStyle: "normal",
            fontSize: "0.875rem",
            lineHeight: 1.6,
            color: "rgba(255, 255, 255, 0.8)",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {location.addressLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </address>

        {location.phone && (
          <div
            style={{
              marginTop: "0.65rem",
              display: "flex",
              alignItems: "center",
              gap: "0.45rem",
              fontSize: "0.875rem",
              color: "rgba(255, 255, 255, 0.85)",
            }}
          >
            <Phone size={13} style={{ color: "var(--brand-teal-light)", flexShrink: 0 }} />
            <a
              href={`tel:${location.phone.replace(/[^+\d]/g, "")}`}
              style={{
                color: "inherit",
                textDecoration: "none",
              }}
            >
              Tel: {location.phone}
            </a>
          </div>
        )}

        {location.googleMapsUrl && (
          <div style={{ marginTop: "1rem" }}>
            <a
              href={location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                fontSize: "0.8125rem",
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                color: "var(--brand-teal-light)",
                textDecoration: "none",
                transition: "color 200ms ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--brand-gold)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--brand-teal-light)")
              }
            >
              <span>Open in Google Maps</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
