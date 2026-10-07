"use client";

import React from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { FadeIn, SlideUp } from "@/components/animation/Reveal";
import { ArrowRight, Send, Mail } from "lucide-react";

export function CorporateClosing() {
  return (
    <Section
      id="corporate-closing"
      theme="gradient"
      spacing="spacious"
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        position: "relative",
        textAlign: "center",
        background: "radial-gradient(ellipse 80% 60% at 50% 35%, rgba(7, 27, 92, 0.55) 0%, #050816 85%)",
      }}
    >
      {/* Thematic Atmospheric Glow */}
      <div
        className="ea-glow-orb-teal"
        style={{ top: "20%", left: "50%", transform: "translateX(-50%)", opacity: 0.28 }}
        aria-hidden="true"
      />

      <PageContainer>
        <div style={{ maxWidth: "860px", margin: "0 auto", position: "relative", zIndex: 10 }}>
          <FadeIn>
            <span className="eyebrow eyebrow-gold" style={{ marginBottom: "1.25rem" }}>
              ENGAGE WITH EURO ASIA
            </span>

            <h2
              className="text-h2"
              style={{
                color: "#FFFFFF",
                lineHeight: "1.2",
                marginBottom: "1.5rem",
                letterSpacing: "-0.02em",
              }}
            >
              Built around people.{" "}
              <span className="text-gradient-teal">Connected across possibilities.</span>
            </h2>

            <p
              className="text-body-lg"
              style={{
                color: "rgba(255, 255, 255, 0.84)",
                maxWidth: "680px",
                margin: "0 auto 2.75rem auto",
                lineHeight: "1.75",
              }}
            >
              Whether you are an enterprise seeking premier destination management, an institution
              exploring academic partnerships, or an organization facilitating specialized care,
              Euro Asia Group provides the trusted foundation for your journey.
            </p>
          </FadeIn>

          {/* CLEAR CTA HIERARCHY: Primary Dominates, Secondary & Tertiary Support */}
          <SlideUp delay={0.16}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "center",
                gap: "1rem",
              }}
            >
              {/* PRIMARY CTA (DOMINANT GOLD) */}
              <Button
                href="/business-verticals/"
                variant="gold"
                size="lg"
                icon={<ArrowRight size={16} />}
              >
                Explore Our Businesses
              </Button>

              {/* SECONDARY CTA (TEAL) */}
              <Button
                href="/enquire/"
                variant="primary"
                size="md"
                icon={<Send size={15} />}
              >
                Enquire Now
              </Button>

              {/* TERTIARY CTA (OUTLINE) */}
              <Button
                href="/contact/"
                variant="outline"
                size="md"
                icon={<Mail size={15} />}
              >
                Contact Us
              </Button>
            </div>
          </SlideUp>
        </div>
      </PageContainer>
    </Section>
  );
}
