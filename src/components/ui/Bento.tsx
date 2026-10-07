"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { GlassCard } from "./GlassCard";
import { Button } from "./Button";

/* -------------------------------------------------------------
 * BentoGrid Container (12-Column Responsive Matrix)
 * ------------------------------------------------------------- */
export interface BentoGridProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: React.ReactNode;
}

export function BentoGrid({
  className,
  children,
  ...props
}: BentoGridProps) {
  return (
    <div
      className={cn("ea-bento-grid", className)}
      {...props}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------
 * BentoCard Base
 * ------------------------------------------------------------- */
export interface BentoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  span?: "8col" | "4col" | "6col" | "12col" | "1x1" | "2x1" | "1x2" | "2x2" | "3x1" | "3x2";
  variant?: "dark" | "light" | "accent";
  className?: string;
  children: React.ReactNode;
}

export function BentoCard({
  span = "4col",
  variant = "dark",
  className,
  children,
  ...props
}: BentoCardProps) {
  // Normalize span to 12-col class
  const spanClass = {
    "8col": "ea-bento-span-8",
    "2x1": "ea-bento-span-8",
    "4col": "ea-bento-span-4",
    "1x1": "ea-bento-span-4",
    "6col": "ea-bento-span-6",
    "12col": "ea-bento-span-12",
    "1x2": "ea-bento-span-4 ea-bento-row-span-2",
    "2x2": "ea-bento-span-8 ea-bento-row-span-2",
    "3x1": "ea-bento-span-12",
    "3x2": "ea-bento-span-12 ea-bento-row-span-2",
  }[span] || "ea-bento-span-4";

  return (
    <GlassCard
      variant={variant}
      interactive
      className={cn("ea-bento-card", spanClass, className)}
      {...props}
    >
      {children}
    </GlassCard>
  );
}

/* -------------------------------------------------------------
 * BentoFeature
 * ------------------------------------------------------------- */
export interface BentoFeatureProps {
  eyebrow?: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
  badge?: string;
  badgeActive?: boolean;
  span?: BentoCardProps["span"];
  className?: string;
  children?: React.ReactNode;
}

export function BentoFeature({
  eyebrow,
  title,
  description,
  icon,
  badge,
  badgeActive = false,
  span = "4col",
  className,
  children,
}: BentoFeatureProps) {
  return (
    <BentoCard span={span} className={className}>
      <div>
        <div className="ea-bento-feature__header">
          {icon && <div className="ea-bento-feature__icon">{icon}</div>}
          {badge && (
            <span
              className={cn(
                "ea-bento-badge",
                badgeActive && "ea-bento-badge--active"
              )}
            >
              {badge}
            </span>
          )}
        </div>

        <div>
          {eyebrow && <span className="eyebrow" style={{ marginBottom: "0.5rem" }}>{eyebrow}</span>}
          <h3
            className="text-h3"
            style={{
              color: "#FFFFFF",
              marginTop: "0.35rem",
              marginBottom: "0.75rem",
            }}
          >
            {title}
          </h3>
          <p
            style={{
              fontSize: "0.9375rem",
              color: "var(--color-text-secondary)",
              lineHeight: "1.65",
            }}
          >
            {description}
          </p>
        </div>
      </div>

      {children && <div style={{ marginTop: "1.5rem" }}>{children}</div>}
    </BentoCard>
  );
}

/* -------------------------------------------------------------
 * BentoStat
 * ------------------------------------------------------------- */
export interface BentoStatProps {
  stat: string;
  label: string;
  description?: string;
  accent?: "teal" | "gold";
  span?: BentoCardProps["span"];
  className?: string;
}

export function BentoStat({
  stat,
  label,
  description,
  accent = "gold",
  span = "4col",
  className,
}: BentoStatProps) {
  return (
    <BentoCard span={span} className={className}>
      <div className="ea-bento-stat">
        <div className={`ea-bento-stat__number ea-bento-stat__number--${accent}`}>
          {stat}
        </div>
        <div className="ea-bento-stat__label">{label}</div>
        {description && <p className="ea-bento-stat__desc">{description}</p>}
      </div>
    </BentoCard>
  );
}

/* -------------------------------------------------------------
 * BentoCTA
 * ------------------------------------------------------------- */
export interface BentoCTAProps {
  title: string;
  description: string;
  actionText: string;
  actionHref: string;
  span?: BentoCardProps["span"];
  className?: string;
}

export function BentoCTA({
  title,
  description,
  actionText,
  actionHref,
  span = "8col",
  className,
}: BentoCTAProps) {
  return (
    <BentoCard
      span={span}
      variant="accent"
      className={className}
    >
      <div style={{ marginBottom: "1.5rem" }}>
        <h3 className="text-h3" style={{ color: "#FFFFFF", marginBottom: "0.75rem" }}>
          {title}
        </h3>
        <p
          style={{
            fontSize: "1rem",
            color: "rgba(255, 255, 255, 0.8)",
            maxWidth: "600px",
            lineHeight: "1.65",
          }}
        >
          {description}
        </p>
      </div>

      <div>
        <Button href={actionHref} variant="gold" size="md">
          {actionText} →
        </Button>
      </div>
    </BentoCard>
  );
}
