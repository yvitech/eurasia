"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { SlideUp, FadeIn } from "@/components/animation/Reveal";

export function TravelImmersiveBanner() {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ["0px", "0px"] : ["-25px", "25px"]
  );

  return (
    <section
      ref={containerRef}
      className="ea-travel-immersive"
      aria-label="Immersive destination journey"
    >
      {/* Background Image with subtle parallax */}
      <motion.div
        style={{
          position: "absolute",
          inset: "-20px",
          y: parallaxY,
          zIndex: 0,
        }}
      >
        <Image
          src="/images/locations/jaanus-jagomagi-Dymu1WiZVko-unsplash.jpg"
          alt="London skyline sunset over River Thames and St. Paul's Cathedral"
          fill
          sizes="100vw"
          className="ea-travel-immersive__img"
        />
      </motion.div>

      {/* Gradient Overlay */}
      <div className="ea-travel-immersive__overlay" aria-hidden="true" />

      {/* Editorial Content */}
      <div className="ea-travel-immersive__content">
        <FadeIn>
          <span className="ea-travel-pill ea-travel-pill--gold" style={{ marginBottom: "1.25rem" }}>
            FLAWLESS CONTINUITY
          </span>
        </FadeIn>

        <SlideUp delay={0.1}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 4.2vw, 3.5rem)",
              fontWeight: 800,
              lineHeight: 1.15,
              color: "#FFFFFF",
              letterSpacing: "-0.02em",
              marginBottom: "1.25rem",
            }}
          >
            &ldquo;From first inspiration
            <br />
            <span className="text-gradient-gold">to the final arrival.&rdquo;</span>
          </h2>
        </SlideUp>

        <SlideUp delay={0.2}>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(1rem, 1.6vw, 1.15rem)",
              color: "rgba(255, 255, 255, 0.85)",
              lineHeight: 1.6,
              maxWidth: "620px",
              margin: "0 auto 2.25rem",
            }}
          >
            Euro Asia coordinates every transfer, allotment, guide, and private venue with
            surgical precision—empowering travel designers and corporate organizers to deliver flawless international journeys.
          </p>
        </SlideUp>

        <SlideUp delay={0.3}>
          <Button
            href="/enquire/"
            variant="gold"
            size="lg"
            icon={<ArrowRight size={17} />}
          >
            Talk to Our DMC Team
          </Button>
        </SlideUp>
      </div>
    </section>
  );
}
