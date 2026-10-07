"use client";

import React from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { LocationGrid } from "@/components/locations/LocationGrid";

export function GlobalMindset() {
  return (
    <Section
      id="global-presence"
      theme="dark"
      spacing="spacious"
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        position: "relative",
        background:
          "radial-gradient(ellipse 65% 50% at 70% 30%, rgba(7, 135, 154, 0.1) 0%, transparent 70%)",
      }}
    >
      <PageContainer>
        <SectionHeading
          eyebrow="GLOBAL PRESENCE"
          eyebrowColor="teal"
          title="Connecting Europe and Asia Through Strategic Offices"
          titleHighlight="and International Operations."
          description="Direct on-ground representations spanning key international commerce hubs, destination centers, and institutional corridors."
        />

        {/* 2 x 2 Premium Shared Location Card Grid */}
        <LocationGrid />
      </PageContainer>
    </Section>
  );
}

// Named alias for semantic clarity
export { GlobalMindset as GlobalPresenceSection };
