"use client";

import React from "react";
import Image from "next/image";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SlideUp, FadeIn } from "@/components/animation/Reveal";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export function TravelClosingCTA() {
  return (
    <Section id="travel-cta" theme="deepNavy" spacing="spacious">
      <PageContainer>
        <div className="ea-travel-cta-box">
          {/* Subtle blurred ambient background image layer */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.12,
              filter: "blur(24px)",
              pointerEvents: "none",
              zIndex: 0,
            }}
          >
            <Image
              src="/images/locations/marina-lobato-kG7pOXbBfNs-unsplash.jpg"
              alt=""
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
            />
          </div>

          {/* Ambient Glow Orb */}
          <div className="ea-travel-cta-glow" aria-hidden="true" />

          {/* Content */}
          <div style={{ position: "relative", zIndex: 1, maxWidth: "720px", margin: "0 auto" }}>
            <FadeIn>
              <span className="ea-travel-pill ea-travel-pill--gold" style={{ marginBottom: "1.25rem" }}>
                BESPOKE DESTINATION PARTNERSHIP
              </span>
            </FadeIn>

            <SlideUp delay={0.1}>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.2rem, 4.6vw, 3.8rem)",
                  fontWeight: 800,
                  lineHeight: 1.12,
                  color: "#FFFFFF",
                  letterSpacing: "-0.025em",
                  textTransform: "uppercase",
                  marginBottom: "1.25rem",
                }}
              >
                Let&apos;s Design
                <br />
                <span className="text-gradient-gold">Your Next Journey.</span>
              </h2>
            </SlideUp>

            <SlideUp delay={0.2}>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "clamp(1rem, 1.5vw, 1.15rem)",
                  color: "rgba(255, 255, 255, 0.8)",
                  lineHeight: 1.6,
                  marginBottom: "2.5rem",
                }}
              >
                Partner with Euro Asia Travel &amp; Events DMC for turnkey corporate travel, bespoke leisure itineraries,
                and seamless international ground handling across the United Kingdom, Europe, and Asia.
              </p>
            </SlideUp>

            <SlideUp delay={0.3}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "1.25rem",
                  flexWrap: "wrap",
                }}
              >
                <Button
                  href="/enquire/"
                  variant="gold"
                  size="lg"
                  icon={<ArrowRight size={17} />}
                >
                  Start a Conversation
                </Button>

                <Button
                  href="/about/"
                  variant="outline"
                  size="lg"
                >
                  Explore Euro Asia
                </Button>
              </div>
            </SlideUp>
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}
