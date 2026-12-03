"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { TravelPackage } from "@/data/packages";
import { Button } from "@/components/ui/Button";

interface PackageCardProps {
  pkg: TravelPackage;
  onEnquire?: (pkg: TravelPackage) => void;
}

export function PackageCard({ pkg, onEnquire }: PackageCardProps) {
  return (
    <article className="ea-pkg-card">
      <Link
        href={`/packages/${pkg.slug}/`}
        className="ea-pkg-card__media"
        aria-label={`View details for ${pkg.title}`}
      >
        <Image
          src={pkg.cardImage}
          alt={pkg.imageAlt}
          fill
          loading="lazy"
          sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
          className="ea-pkg-card__img"
        />
        <div className="ea-pkg-card__media-overlay" aria-hidden="true" />

        <div
          style={{
            position: "absolute",
            top: "0.9rem",
            left: "0.9rem",
            right: "0.9rem",
            zIndex: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.5rem",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.3rem",
              padding: "0.25rem 0.65rem",
              borderRadius: "6px",
              backgroundColor: "rgba(5, 8, 22, 0.82)",
              border: "1px solid rgba(255, 255, 255, 0.16)",
              color: "#FFFFFF",
              fontSize: "0.6875rem",
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            <MapPin size={11} style={{ color: "var(--brand-teal-light)" }} />
            {pkg.country}
          </span>
        </div>
      </Link>

      <div className="ea-pkg-card__body">
        <div>
          <div
            style={{
              fontSize: "0.75rem",
              color: "var(--brand-teal-light)",
              fontWeight: 600,
              marginBottom: "0.35rem",
            }}
          >
            {pkg.destination}
          </div>

          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.2rem",
              fontWeight: 700,
              color: "#FFFFFF",
              lineHeight: 1.25,
              marginBottom: "0.55rem",
            }}
          >
            <Link href={`/packages/${pkg.slug}/`} style={{ color: "inherit", textDecoration: "none" }}>
              {pkg.title}
            </Link>
          </h3>

          <p
            style={{
              fontSize: "0.875rem",
              color: "rgba(255, 255, 255, 0.72)",
              lineHeight: 1.55,
              marginBottom: "1rem",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {pkg.overview}
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.45rem",
              padding: "0.85rem 0.95rem",
              borderRadius: "10px",
              backgroundColor: "rgba(255, 255, 255, 0.03)",
              border: "1px solid rgba(255, 255, 255, 0.07)",
              fontSize: "0.8125rem",
              color: "rgba(255, 255, 255, 0.8)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
              <Clock size={14} style={{ color: "var(--brand-gold)", flexShrink: 0 }} />
              <span>{pkg.duration}</span>
            </div>
          </div>
        </div>

        <div
          style={{
            paddingTop: "0.85rem",
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            display: "flex",
            flexDirection: "column",
            gap: "0.9rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "0.75rem" }}>
            <div>
              <span
                style={{
                  display: "block",
                  fontSize: "0.6875rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "rgba(255, 255, 255, 0.52)",
                  fontWeight: 600,
                }}
              >
                Starting From
              </span>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.25rem",
                  fontWeight: 800,
                  color: "var(--brand-gold)",
                }}
              >
                {pkg.startingPrice}
              </span>
            </div>

            {pkg.minGroupSize && (
              <span style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.6)" }}>
                {pkg.minGroupSize}
              </span>
            )}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.65rem" }}>
            <Button
              href={`/packages/${pkg.slug}/`}
              variant="outline"
              size="sm"
              className="ea-w-full ea-justify-center"
            >
              View Details
            </Button>

            {onEnquire ? (
              <Button
                type="button"
                variant="gold"
                size="sm"
                className="ea-w-full ea-justify-center"
                icon={<ArrowRight size={14} />}
                onClick={() => onEnquire(pkg)}
              >
                Enquire Now
              </Button>
            ) : (
              <Button
                href={`/packages/${pkg.slug}/#package-enquiry`}
                variant="gold"
                size="sm"
                className="ea-w-full ea-justify-center"
                icon={<ArrowRight size={14} />}
              >
                Enquire Now
              </Button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
