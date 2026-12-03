"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function TravelHero() {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ["0px", "0px"] : ["0px", "28px"]
  );

  const handleScrollToExperiences = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("experiences");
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
      ref={containerRef}
      className="ea-travel-hero"
      aria-label="Euro Asia Travel & Events DMC Hero"
    >
      {/* 1. Cinematic Background Image */}
      <motion.div
        className="ea-travel-hero__bg"
        style={{ y: parallaxY }}
        initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0.01 : 1.2,
          ease: [0.16, 1, 0.3, 1] as const,
        }}
      >
        <Image
          src="/images/locations/marina-lobato-kG7pOXbBfNs-unsplash.jpg"
          alt="Ha Long Bay emerald waters and limestone karsts, Vietnam"
          fill
          priority
          sizes="100vw"
          className="ea-travel-hero__img"
        />
      </motion.div>

      {/* 2. Gradient Overlay & Subtle Atmospheric Glow */}
      <div className="ea-travel-hero__overlay" aria-hidden="true" />
      <div className="ea-travel-hero__glow" aria-hidden="true" />

      {/* 3. Editorial Typography Content */}
      <div className="ea-travel-hero__content">
        <motion.div
          custom={0.15}
          initial="hidden"
          animate="visible"
          variants={itemVariants}
        >
          <span className="ea-travel-pill ea-travel-pill--gold">
            <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "var(--brand-gold)" }} />
            EURO ASIA TRAVEL &amp; EVENTS DMC
          </span>
        </motion.div>

        <motion.h1
          custom={0.3}
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          className="ea-travel-hero__title"
        >
          Journeys Designed
          <br />
          <span className="text-gradient-gold">Around the Way You Travel.</span>
        </motion.h1>

        <motion.p
          custom={0.45}
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          className="ea-travel-hero__desc"
        >
          Euro Asia Travel &amp; Events DMC delivers comprehensive ground handling, high-touch corporate travel,
          and bespoke leisure programs backed by 14+ years of specialized destination operations and
          uncompromising international execution.
        </motion.p>

        <motion.div
          custom={0.6}
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          className="ea-travel-hero__actions"
        >
          <Button
            href="/enquire/"
            variant="gold"
            size="lg"
            icon={<ArrowRight size={17} />}
          >
            Plan Your Journey
          </Button>

          <Button
            href="#experiences"
            variant="glass"
            size="lg"
            onClick={handleScrollToExperiences}
          >
            Explore Experiences ↓
          </Button>
        </motion.div>
      </div>

      {/* 4. Minimal Scroll Indicator */}
      <motion.button
        type="button"
        onClick={handleScrollToExperiences}
        aria-label="Scroll to experiences"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0.01 : 0.8,
          delay: shouldReduceMotion ? 0 : 0.85,
        }}
        style={{
          position: "absolute",
          bottom: "1.75rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.3rem",
          color: "rgba(255, 255, 255, 0.6)",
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
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          DISCOVER
        </span>
        <motion.div
          animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        >
          <ChevronDown size={15} />
        </motion.div>
      </motion.button>
    </section>
  );
}
