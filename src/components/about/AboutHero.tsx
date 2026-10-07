"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ChevronDown, Compass, GraduationCap, HeartPulse } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function AboutHero() {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Subtle restrained parallax on scroll (0 -> 24px)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ["0px", "0px"] : ["0px", "22px"]
  );

  const handleScrollClick = (targetId: string) => {
    const cleanId = targetId.replace("#", "");
    const el = document.getElementById(cleanId);
    if (el) {
      const navOffset = 84;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: "smooth",
      });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior: "smooth" });
    }
  };

  // Staggered motion variants (fast, smooth, subtle)
  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: (customDelay: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.55,
        delay: shouldReduceMotion ? 0 : customDelay,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    }),
  };

  return (
    <section
      ref={containerRef}
      className="ea-cinematic-hero relative w-full overflow-hidden"
      aria-label="About Euro Asia Group Hero"
      style={{
        position: "relative",
        width: "100%",
        minHeight: "clamp(640px, 92vh, 940px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* 1. Background Image with Subtle Parallax */}
      <motion.div
        style={{
          position: "absolute",
          inset: "-20px",
          y: parallaxY,
          zIndex: 0,
        }}
        initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0.01 : 1.0,
          ease: [0.16, 1, 0.3, 1] as const,
        }}
      >
        <Image
          src="/images/heroes/about.jpg"
          alt="Euro Asia Group Corporate Identity and International Stewardship"
          fill
          priority
          sizes="100vw"
          quality={90}
          style={{
            objectFit: "cover",
            objectPosition: "center 35%",
          }}
        />
      </motion.div>

      {/* 2. Layered Navy Gradient Overlay for Crisp Legibility */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(5, 8, 22, 0.82) 0%, rgba(5, 8, 22, 0.55) 42%, rgba(5, 8, 22, 0.85) 82%, #050816 100%)",
          zIndex: 1,
        }}
        aria-hidden="true"
      />

      {/* 3. Subtle Abstract Network & Globe Coordinates Motif */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          pointerEvents: "none",
          overflow: "hidden",
          opacity: 0.22,
        }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1200 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        >
          <circle cx="600" cy="400" r="260" stroke="rgba(7, 135, 154, 0.35)" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="600" cy="400" r="380" stroke="rgba(245, 166, 35, 0.22)" strokeWidth="1" strokeDasharray="3 8" />
          <circle cx="600" cy="400" r="500" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />
          <path d="M260,460 Q600,220 940,430" stroke="rgba(7, 135, 154, 0.4)" strokeWidth="1.2" strokeDasharray="6 6" />
          <path d="M340,360 Q600,560 860,370" stroke="rgba(245, 166, 35, 0.3)" strokeWidth="1.2" strokeDasharray="4 8" />
        </svg>
      </div>

      {/* 4. Thematic Atmospheric Glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 75% 65% at 50% 45%, rgba(7, 135, 154, 0.2) 0%, rgba(245, 166, 35, 0.07) 45%, transparent 75%)",
          zIndex: 2,
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />

      {/* 5. Hero Content Container */}
      <div
        className="ea-container"
        style={{
          position: "relative",
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          paddingTop: "6.5rem",
          paddingBottom: "5.5rem",
          maxWidth: "900px",
        }}
      >
        {/* Eyebrow */}
        <motion.span
          className="eyebrow eyebrow-gold"
          custom={0.15}
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          style={{
            letterSpacing: "0.22em",
            fontSize: "0.8125rem",
            marginBottom: "1.25rem",
          }}
        >
          EURO ASIA GROUP
        </motion.span>

        {/* Sole H1 on the entire page */}
        <motion.h1
          custom={0.28}
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.35rem, 5.2vw, 4.2rem)",
            fontWeight: 800,
            lineHeight: 1.12,
            letterSpacing: "-0.025em",
            color: "#FFFFFF",
            maxWidth: "840px",
            marginBottom: "1.35rem",
          }}
        >
          Connecting People, Possibilities & Progress.
        </motion.h1>

        {/* Supporting Copy establishing the three verticals */}
        <motion.p
          custom={0.4}
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(1.05rem, 1.8vw, 1.25rem)",
            color: "rgba(255, 255, 255, 0.84)",
            lineHeight: 1.65,
            maxWidth: "740px",
            marginBottom: "2rem",
          }}
        >
          Euro Asia Group stewards an international enterprise connecting people, institutions,
          and cross-border opportunities across three dedicated verticals:{" "}
          <strong style={{ color: "#FFFFFF", fontWeight: 600 }}>Travel & Tourism</strong>,{" "}
          <strong style={{ color: "#FFFFFF", fontWeight: 600 }}>Education</strong>, and{" "}
          <strong style={{ color: "#FFFFFF", fontWeight: 600 }}>Healthcare</strong>.
        </motion.p>

        {/* Sleek Liquid Glass Vertical Indicator Pills */}
        <motion.div
          custom={0.52}
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "0.75rem",
            marginBottom: "2.5rem",
          }}
        >
          <div
            style={{
              padding: "0.45rem 1rem",
              borderRadius: "var(--radius-pill)",
              backgroundColor: "rgba(9, 17, 46, 0.6)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(7, 135, 154, 0.35)",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              fontSize: "0.8125rem",
              color: "rgba(255, 255, 255, 0.9)",
              boxShadow: "0 4px 16px rgba(0, 0, 0, 0.3)",
            }}
          >
            <Compass size={15} style={{ color: "var(--brand-teal-light)" }} />
            <span>Travel & Tourism</span>
          </div>

          <div
            style={{
              padding: "0.45rem 1rem",
              borderRadius: "var(--radius-pill)",
              backgroundColor: "rgba(9, 17, 46, 0.6)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(245, 166, 35, 0.35)",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              fontSize: "0.8125rem",
              color: "rgba(255, 255, 255, 0.9)",
              boxShadow: "0 4px 16px rgba(0, 0, 0, 0.3)",
            }}
          >
            <GraduationCap size={15} style={{ color: "var(--brand-gold)" }} />
            <span>Education</span>
          </div>

          <div
            style={{
              padding: "0.45rem 1rem",
              borderRadius: "var(--radius-pill)",
              backgroundColor: "rgba(9, 17, 46, 0.6)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(7, 135, 154, 0.35)",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              fontSize: "0.8125rem",
              color: "rgba(255, 255, 255, 0.9)",
              boxShadow: "0 4px 16px rgba(0, 0, 0, 0.3)",
            }}
          >
            <HeartPulse size={15} style={{ color: "var(--brand-teal-light)" }} />
            <span>Healthcare</span>
          </div>
        </motion.div>

        {/* Primary Action CTA — Our Story */}
        <motion.div
          custom={0.64}
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Button
            href="#our-story"
            variant="gold"
            size="lg"
            icon={<ChevronDown size={18} />}
            onClick={(e) => {
              e.preventDefault();
              handleScrollClick("our-story");
            }}
          >
            Our Story
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

