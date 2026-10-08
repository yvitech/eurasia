"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { type HeroCta } from "@/data/heroes";

export interface CinematicHeroProps {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: HeroCta;
  secondaryCta?: HeroCta;
  scrollTargetId?: string;
  theme?: "default" | "gold" | "teal" | "geographic";
  align?: "center" | "left";
  className?: string;
}

export function CinematicHero({
  image,
  alt,
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  scrollTargetId,
  theme = "default",
  align = "center",
  className = "",
}: CinematicHeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Subtle restrained parallax on scroll (0 -> 24px maximum)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ["0px", "0px"] : ["0px", "24px"]
  );

  const handleScrollClick = (targetId?: string) => {
    const id = targetId || scrollTargetId;
    if (id) {
      const cleanId = id.replace("#", "");
      const el = document.getElementById(cleanId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    // Fallback: scroll by viewport height
    window.scrollBy({ top: window.innerHeight * 0.85, behavior: "smooth" });
  };

  // Subtle staggered entrance sequence (0ms image, 200ms eyebrow, 350ms title, 500ms desc, 650ms CTA, 900ms scroll)
  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 18 },
    visible: (customDelay: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.6,
        delay: shouldReduceMotion ? 0 : customDelay,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    }),
  };

  // Theme glow colors
  const glowOverlay = {
    default:
      "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(7, 135, 154, 0.16) 0%, rgba(245, 166, 35, 0.08) 40%, transparent 75%)",
    gold:
      "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(245, 166, 35, 0.18) 0%, rgba(7, 135, 154, 0.08) 40%, transparent 75%)",
    teal:
      "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(7, 135, 154, 0.22) 0%, rgba(12, 165, 189, 0.1) 40%, transparent 75%)",
    geographic:
      "radial-gradient(ellipse 80% 65% at 50% 45%, rgba(7, 135, 154, 0.2) 0%, rgba(9, 17, 46, 0.4) 50%, transparent 80%)",
  }[theme];

  return (
    <section
      ref={containerRef}
      className={`ea-cinematic-hero ${className}`}
      aria-label={title}
      style={{
        position: "relative",
        width: "100%",
        minHeight: "clamp(600px, 88vh, 920px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* 1. Cinematic Background Image with Subtle Parallax */}
      <motion.div
        style={{
          position: "absolute",
          inset: "-20px",
          y: parallaxY,
          zIndex: 0,
          willChange: "transform",
        }}
        initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0.01 : 1.1,
          ease: [0.16, 1, 0.3, 1] as const,
        }}
      >
        <Image
          src={image}
          alt={alt}
          fill
          priority
          sizes="100vw"
          quality={90}
          style={{
            objectFit: "cover",
            objectPosition: "center 40%",
          }}
        />
      </motion.div>

      {/* 2. Sophisticated Dark Navy Gradient Overlay (preserves image vibrancy while ensuring crisp text readability) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(5, 8, 22, 0.74) 0%, rgba(5, 8, 22, 0.48) 42%, rgba(5, 8, 22, 0.8) 84%, #050816 100%)",
          zIndex: 1,
        }}
        aria-hidden="true"
      />

      {/* 3. Thematic Atmospheric Glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: glowOverlay,
          zIndex: 2,
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />

      {/* 4. Content Area */}
      <div
        className="ea-container"
        style={{
          position: "relative",
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: align === "center" ? "center" : "flex-start",
          textAlign: align === "center" ? "center" : "left",
          paddingTop: "5rem",
          paddingBottom: "5.5rem",
          maxWidth: "860px",
        }}
      >
        {/* Eyebrow */}
        <motion.span
          className="eyebrow"
          custom={0.2}
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          style={{
            color: "var(--brand-gold)",
            letterSpacing: "0.22em",
            fontSize: "0.75rem",
            marginBottom: "1rem",
            display: "inline-block",
          }}
        >
          {eyebrow}
        </motion.span>

        {/* Headline */}
        <motion.h1
          custom={0.35}
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.35rem, 5.2vw, 4.25rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            color: "#FFFFFF",
            textTransform: "uppercase",
            marginBottom: "1.25rem",
          }}
        >
          {title}
        </motion.h1>

        {/* Short Supporting Sentence */}
        <motion.p
          custom={0.5}
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(1.05rem, 1.8vw, 1.25rem)",
            color: "rgba(255, 255, 255, 0.85)",
            lineHeight: 1.55,
            maxWidth: "640px",
            marginBottom: "2.5rem",
          }}
        >
          {description}
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={0.65}
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: align === "center" ? "center" : "flex-start",
            gap: "1rem",
          }}
        >
          <Button
            href={primaryCta.href}
            variant={primaryCta.variant || "gold"}
            size="lg"
            icon={<ArrowRight size={16} />}
            onClick={
              primaryCta.isScrollTarget
                ? (e) => {
                    e.preventDefault();
                    handleScrollClick(primaryCta.href);
                  }
                : undefined
            }
          >
            {primaryCta.label}
          </Button>

          {secondaryCta && (
            <Button
              href={secondaryCta.href}
              variant={secondaryCta.variant || "outline"}
              size="lg"
              onClick={
                secondaryCta.isScrollTarget
                  ? (e) => {
                      e.preventDefault();
                      handleScrollClick(secondaryCta.href);
                    }
                  : undefined
              }
            >
              {secondaryCta.label}
            </Button>
          )}
        </motion.div>
      </div>

      {/* 5. Minimal Scroll Indicator */}
      <motion.button
        type="button"
        onClick={() => handleScrollClick()}
        aria-label="Scroll to page content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0.01 : 0.8,
          delay: shouldReduceMotion ? 0 : 0.9,
        }}
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.35rem",
          background: "transparent",
          border: "none",
          color: "rgba(255, 255, 255, 0.6)",
          cursor: "pointer",
          padding: "0.5rem",
          outline: "none",
          transition: "color 200ms ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--brand-gold)")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255, 255, 255, 0.6)")}
      >
        <span
          style={{
            fontSize: "0.6875rem",
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
          }}
        >
          SCROLL
        </span>
        <motion.div
          animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </motion.button>
    </section>
  );
}
