"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";

export function PackagesHero() {
  const shouldReduceMotion = useReducedMotion();

  const handleScroll = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="ea-pkg-hero" aria-label="Euro Asia Travel Packages">
      <div className="ea-pkg-hero__bg">
        <Image
          src="/images/packages/japan-cherry-blossom.jpg"
          alt="Mount Fuji and Chureito Pagoda surrounded by cherry blossoms in Japan"
          fill
          priority
          sizes="100vw"
          className="ea-pkg-hero__img"
        />
      </div>

      <div className="ea-pkg-hero__overlay" aria-hidden="true" />

      <div className="ea-pkg-hero__content">
        <PageContainer>
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.65, ease: [0.16, 1, 0.3, 1] }}
            style={{ maxWidth: "740px" }}
          >
            <span className="eyebrow eyebrow-gold" style={{ marginBottom: "0.9rem" }}>
              EURO ASIA TRAVEL &amp; EVENTS DMC
            </span>

            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.35rem, 5vw, 4.1rem)",
                fontWeight: 800,
                lineHeight: 1.08,
                color: "#FFFFFF",
                letterSpacing: "-0.02em",
                marginBottom: "1rem",
              }}
            >
              Discover Extraordinary{" "}
              <span className="text-gradient-gold">Journeys</span>
            </h1>

            <p
              style={{
                fontSize: "clamp(1.05rem, 1.8vw, 1.25rem)",
                color: "rgba(255, 255, 255, 0.86)",
                lineHeight: 1.6,
                maxWidth: "580px",
                marginBottom: "2rem",
              }}
            >
              Explore thoughtfully curated international holidays with Euro Asia.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
              <Button
                href="#featured-packages"
                variant="gold"
                size="lg"
                icon={<ArrowRight size={16} />}
                onClick={(e) => {
                  e.preventDefault();
                  handleScroll("featured-packages");
                }}
              >
                Explore Packages
              </Button>
              <Button
                href="#plan-your-trip"
                variant="outline"
                size="lg"
                onClick={(e) => {
                  e.preventDefault();
                  handleScroll("plan-your-trip");
                }}
              >
                Plan Your Journey
              </Button>
            </div>
          </motion.div>
        </PageContainer>
      </div>
    </section>
  );
}
