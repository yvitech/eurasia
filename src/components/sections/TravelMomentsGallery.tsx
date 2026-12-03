"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SlideUp } from "@/components/animation/Reveal";
import { Button } from "@/components/ui/Button";

import { TRAVEL_MOMENTS, type TravelMoment } from "@/data/experiences";

interface TravelMomentsGalleryProps {
  id?: string;
  theme?: "dark" | "deepNavy";
  eyebrow?: string;
  title?: string;
  titleHighlight?: string;
  description?: string;
  moments?: TravelMoment[];
  ctaHref?: string;
  ctaLabel?: string;
}

export function TravelMomentsGallery({
  id = "travel-moments",
  theme = "deepNavy",
  eyebrow = "REAL TRAVEL MOMENTS",
  title = "Vibrant Experiences",
  titleHighlight = "Across Every Route",
  description = "From island beaches and lantern-lit rivers to neon city nights and sunny European canals—real moments crafted across our destinations.",
  moments = TRAVEL_MOMENTS,
  ctaHref = "/packages/",
  ctaLabel = "Explore Travel Packages",
}: TravelMomentsGalleryProps) {
  return (
    <Section
      id={id}
      theme={theme}
      spacing="spacious"
      style={{ borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}
    >
      <PageContainer>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "1.5rem",
            marginBottom: "2.5rem",
          }}
        >
          <SectionHeading
            eyebrow={eyebrow}
            eyebrowColor="gold"
            title={title}
            titleHighlight={titleHighlight}
            description={description}
            className="!mb-0"
          />
          {ctaHref && (
            <Button href={ctaHref} variant="outline" size="sm" icon={<ArrowRight size={14} />}>
              {ctaLabel}
            </Button>
          )}
        </div>

        <div className="ea-dest-grid">
          {moments.map((moment, idx) => (
            <SlideUp key={moment.id} delay={Math.min(idx * 0.05, 0.25)}>
              <Link href={moment.href} className="ea-dest-tile ea-w-full" style={{ display: "flex" }}>
                <Image
                  src={moment.image}
                  alt={moment.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="ea-dest-tile__img"
                />
                <div className="ea-dest-tile__overlay" aria-hidden="true" />
                <div className="ea-dest-tile__content">
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.3rem",
                      fontSize: "0.6875rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: "var(--brand-teal-light)",
                      marginBottom: "0.25rem",
                    }}
                  >
                    <MapPin size={11} />
                    {moment.location}
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.2rem",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      marginBottom: "0.2rem",
                    }}
                  >
                    {moment.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.8125rem",
                      color: "rgba(255, 255, 255, 0.78)",
                      margin: 0,
                      lineHeight: 1.45,
                    }}
                  >
                    {moment.caption}
                  </p>
                </div>
              </Link>
            </SlideUp>
          ))}
        </div>
      </PageContainer>
    </Section>
  );
}
