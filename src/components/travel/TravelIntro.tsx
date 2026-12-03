"use client";

import React from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SlideUp, FadeIn } from "@/components/animation/Reveal";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export function TravelIntro() {
  return (
    <Section id="travel-intro" theme="dark" spacing="spacious">
      <PageContainer>
        <div className="ea-travel-intro-grid">
          {/* Left Column: Eyebrow + Large Typography */}
          <div>
            <FadeIn>
              <span className="eyebrow eyebrow-gold" style={{ marginBottom: "1rem" }}>
                TRAVEL &amp; TOURISM
              </span>
            </FadeIn>
            <SlideUp delay={0.1}>
              <h2 className="ea-travel-intro__lead">
                More Than a Destination.
                <br />
                <span className="text-gradient-teal">
                  An Experience Designed Around You.
                </span>
              </h2>
            </SlideUp>
          </div>

          {/* Right Column: Supporting Paragraph + CTA */}
          <div>
            <SlideUp delay={0.2}>
              <p className="ea-travel-intro__body" style={{ marginBottom: "1.75rem" }}>
                True destination management transcends basic reservations. It is the art of curating
                seamless passage across cultures, landscapes, and high-stakes engagements. Backed by
                over 14 years of direct operations across Europe and Asia, Euro Asia Travel &amp; Events DMC
                coordinates every private transfer, premium accommodation allotment, VIP entry, and
                multilingual specialist with exacting discretion and end-to-end reliability.
              </p>
            </SlideUp>

            <SlideUp delay={0.3}>
              <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
                <Button href="/enquire/" variant="gold" size="md" icon={<ArrowRight size={16} />}>
                  Start Planning
                </Button>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    fontSize: "0.875rem",
                    color: "rgba(255, 255, 255, 0.6)",
                  }}
                >
                  <span style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "var(--brand-teal-light)" }} />
                  Full DMC Ground Coverage
                </div>
              </div>
            </SlideUp>
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}
