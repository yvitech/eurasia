"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "dark" | "light" | "accent";
  interactive?: boolean;
  highlight?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function GlassCard({
  variant = "dark",
  interactive = false,
  highlight = true,
  className,
  children,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "ea-glass-card",
        `ea-glass-card--${variant}`,
        interactive && "ea-glass-card--interactive",
        highlight && "ea-glass-card--highlight",
        className
      )}
      {...props}
    >
      {highlight && <div className="ea-glass-card__highlight-glow" aria-hidden="true" />}
      <div className="ea-glass-card__content relative z-10">{children}</div>
    </div>
  );
}
