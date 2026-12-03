"use client";

import React from "react";
import { FadeIn } from "@/components/animation/Reveal";
import { Globe, ShieldCheck, Clock } from "lucide-react";

export function GlobalNetworkCorridor() {
  return (
    <div
      style={{
        borderRadius: "24px",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        backgroundColor: "rgba(9, 17, 46, 0.65)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        padding: "clamp(1.75rem, 3.5vw, 2.5rem)",
        position: "relative",
        overflow: "hidden",
        marginBottom: "3.5rem",
        boxShadow: "0 20px 48px rgba(0, 0, 0, 0.45)",
      }}
    >
      {/* Background Decorative Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.05,
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />

      {/* Atmospheric Glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "500px",
          height: "240px",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(7, 135, 154, 0.14) 0%, transparent 70%)",
          filter: "blur(70px)",
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />

      {/* Header Bar */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          paddingBottom: "1.5rem",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          marginBottom: "2rem",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <Globe size={18} style={{ color: "var(--brand-teal-light)" }} />
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "0.875rem",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#FFFFFF",
            }}
          >
            Operational Axis: Europe &rarr; Asia
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.35rem",
              fontSize: "0.6875rem",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "var(--brand-gold)",
              padding: "0.25rem 0.65rem",
              borderRadius: "9999px",
              backgroundColor: "rgba(245, 166, 35, 0.12)",
              border: "1px solid rgba(245, 166, 35, 0.25)",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                backgroundColor: "var(--brand-gold)",
              }}
            />
            Synchronized Desks
          </span>
        </div>
      </div>

      {/* Six-Node Corridor Flow Diagram */}
      <FadeIn>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(185px, 1fr))",
            gap: "1.5rem",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Node 1: Netherlands */}
          <div
            style={{
              padding: "1.25rem",
              borderRadius: "16px",
              backgroundColor: "rgba(5, 8, 22, 0.55)",
              border: "1px solid rgba(255, 255, 255, 0.06)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.5rem" }}>
              <span style={{ fontSize: "0.6875rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--brand-gold)" }}>
                01 / EUROPE
              </span>
              <span style={{ fontSize: "0.625rem", color: "var(--brand-teal-light)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Anchor
              </span>
            </div>
            <h4 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, color: "#FFFFFF", marginBottom: "0.25rem" }}>
              Amsterdam, Netherlands
            </h4>
            <p style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.65)", lineHeight: 1.5, margin: 0 }}>
              Strategic Gateway &amp; European Cross-Border Direction
            </p>
          </div>

          {/* Node 2: Hyderabad */}
          <div
            style={{
              padding: "1.25rem",
              borderRadius: "16px",
              backgroundColor: "rgba(5, 8, 22, 0.55)",
              border: "1px solid rgba(255, 255, 255, 0.06)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.5rem" }}>
              <span style={{ fontSize: "0.6875rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--brand-gold)" }}>
                02 / SOUTH ASIA
              </span>
              <span style={{ fontSize: "0.625rem", color: "var(--brand-teal-light)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Corporate Hub
              </span>
            </div>
            <h4 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, color: "#FFFFFF", marginBottom: "0.25rem" }}>
              Hyderabad, India
            </h4>
            <p style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.65)", lineHeight: 1.5, margin: 0 }}>
              Corporate Administration &amp; Subcontinent Coordination
            </p>
          </div>

          {/* Node 3: Vietnam */}
          <div
            style={{
              padding: "1.25rem",
              borderRadius: "16px",
              backgroundColor: "rgba(5, 8, 22, 0.55)",
              border: "1px solid rgba(255, 255, 255, 0.06)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.5rem" }}>
              <span style={{ fontSize: "0.6875rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--brand-gold)" }}>
                03 / SOUTHEAST ASIA
              </span>
              <span style={{ fontSize: "0.625rem", color: "var(--brand-teal-light)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Regional DMC
              </span>
            </div>
            <h4 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, color: "#FFFFFF", marginBottom: "0.25rem" }}>
              Hanoi, Vietnam
            </h4>
            <p style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.65)", lineHeight: 1.5, margin: 0 }}>
              Indochina Ground Operations &amp; Destination Logistics
            </p>
          </div>

          {/* Node 4: Bali */}
          <div
            style={{
              padding: "1.25rem",
              borderRadius: "16px",
              backgroundColor: "rgba(5, 8, 22, 0.55)",
              border: "1px solid rgba(255, 255, 255, 0.06)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.5rem" }}>
              <span style={{ fontSize: "0.6875rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--brand-gold)" }}>
                04 / ARCHIPELAGO
              </span>
              <span style={{ fontSize: "0.625rem", color: "var(--brand-teal-light)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Leisure Center
              </span>
            </div>
            <h4 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, color: "#FFFFFF", marginBottom: "0.25rem" }}>
              Bali, Indonesia
            </h4>
            <p style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.65)", lineHeight: 1.5, margin: 0 }}>
              Island Ground Coordination &amp; Hospitality Center
            </p>
          </div>

          {/* Node 5: Japan */}
          <div
            style={{
              padding: "1.25rem",
              borderRadius: "16px",
              backgroundColor: "rgba(5, 8, 22, 0.55)",
              border: "1px solid rgba(255, 255, 255, 0.06)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.5rem" }}>
              <span style={{ fontSize: "0.6875rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--brand-gold)" }}>
                05 / EAST ASIA
              </span>
              <span style={{ fontSize: "0.625rem", color: "var(--brand-teal-light)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Regional Desk
              </span>
            </div>
            <h4 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, color: "#FFFFFF", marginBottom: "0.25rem" }}>
              Tokyo, Japan
            </h4>
            <p style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.65)", lineHeight: 1.5, margin: 0 }}>
              East Asia Ground Operations &amp; Partner Liaison
            </p>
          </div>

          {/* Node 6: South Korea */}
          <div
            style={{
              padding: "1.25rem",
              borderRadius: "16px",
              backgroundColor: "rgba(5, 8, 22, 0.55)",
              border: "1px solid rgba(255, 255, 255, 0.06)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.5rem" }}>
              <span style={{ fontSize: "0.6875rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--brand-gold)" }}>
                06 / EAST ASIA
              </span>
              <span style={{ fontSize: "0.625rem", color: "var(--brand-teal-light)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Regional Desk
              </span>
            </div>
            <h4 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, color: "#FFFFFF", marginBottom: "0.25rem" }}>
              Seoul, South Korea
            </h4>
            <p style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.65)", lineHeight: 1.5, margin: 0 }}>
              East Asia Destination Coordination &amp; Partner Support
            </p>
          </div>
        </div>
      </FadeIn>

      {/* Operational Highlights Footer */}
      <div
        style={{
          marginTop: "1.75rem",
          paddingTop: "1.25rem",
          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          fontSize: "0.8125rem",
          color: "rgba(255, 255, 255, 0.6)",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <ShieldCheck size={16} style={{ color: "var(--brand-teal-light)" }} />
          <span>Direct on-ground contracting without unverified intermediaries.</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Clock size={16} style={{ color: "var(--brand-gold)" }} />
          <span>Coordinated cross-border operational hours.</span>
        </div>
      </div>
    </div>
  );
}
