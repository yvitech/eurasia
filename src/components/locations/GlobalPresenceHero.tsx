"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";
import { ArrowDown, ArrowRight } from "lucide-react";

export function GlobalPresenceHero() {
  const shouldReduceMotion = useReducedMotion();

  const handleScrollToLocations = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("locations-grid");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: (customDelay: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.65,
        delay: shouldReduceMotion ? 0 : customDelay,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    }),
  };

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: "var(--bg-dark)",
        minHeight: "clamp(480px, 62vh, 640px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}
      aria-label="Global Presence Hero"
    >
      {/* 1. Subtle Ambient Gradient & Radial Glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 70% 60% at 50% 30%, rgba(7, 135, 154, 0.18) 0%, rgba(7, 27, 92, 0.25) 50%, var(--bg-dark) 90%)",
          zIndex: 0,
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />

      {/* 2. Restrained Coordinate Grid Texture */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.06,
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          zIndex: 0,
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />

      {/* 3. Gold Atmospheric Accent Orb */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          right: "15%",
          width: "420px",
          height: "300px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(245, 166, 35, 0.08) 0%, transparent 70%)",
          filter: "blur(90px)",
          zIndex: 0,
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />

      {/* 4. Editorial Typography Content */}
      <PageContainer style={{ position: "relative", zIndex: 1, width: "100%" }}>
        <div
          style={{
            maxWidth: "840px",
            margin: "0 auto",
            textAlign: "center",
            paddingTop: "6rem",
            paddingBottom: "5.5rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Eyebrow */}
          <motion.div
            custom={0.15}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
          >
            <span
              className="eyebrow eyebrow-gold"
              style={{
                letterSpacing: "0.22em",
                fontSize: "0.75rem",
                marginBottom: "1.25rem",
                display: "inline-block",
              }}
            >
              EURO ASIA GROUP
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            custom={0.3}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem, 5.5vw, 4.4rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.025em",
              color: "#FFFFFF",
              textTransform: "uppercase",
              marginBottom: "1.35rem",
            }}
          >
            Connecting Europe{" "}
            <span className="text-gradient-teal">&amp; Asia</span>
          </motion.h1>

          {/* Supporting Copy */}
          <motion.p
            custom={0.45}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(1.05rem, 1.8vw, 1.25rem)",
              color: "rgba(255, 255, 255, 0.85)",
              lineHeight: 1.6,
              maxWidth: "640px",
              margin: "0 auto 2.5rem",
            }}
          >
            A connected operational network across strategic locations in Europe
            and Asia.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            custom={0.6}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "1.25rem",
              flexWrap: "wrap",
            }}
          >
            <Button
              href="#locations-grid"
              variant="gold"
              size="lg"
              icon={<ArrowDown size={16} />}
              onClick={handleScrollToLocations}
            >
              View Strategic Locations
            </Button>
            <Button href="/contact/" variant="outline" size="lg" icon={<ArrowRight size={16} />}>
              Contact Regional Office
            </Button>
          </motion.div>
        </div>
      </PageContainer>
    </section>
  );
}
