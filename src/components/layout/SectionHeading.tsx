import React from "react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow?: string;
  eyebrowColor?: "teal" | "gold";
  title: string;
  titleHighlight?: string;
  description?: string;
  align?: "left" | "center" | "right";
  theme?: "dark" | "light";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  eyebrowColor = "teal",
  title,
  titleHighlight,
  description,
  align = "left",
  theme = "dark",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isRight = align === "right";

  return (
    <div
      className={cn("ea-section-heading", className)}
      style={{
        display: "flex",
        flexDirection: "column",
        maxWidth: "760px",
        marginBottom: "3.5rem",
        alignItems: isCenter ? "center" : isRight ? "flex-end" : "flex-start",
        textAlign: isCenter ? "center" : isRight ? "right" : "left",
        marginLeft: isCenter ? "auto" : undefined,
        marginRight: isCenter ? "auto" : undefined,
      }}
    >
      {eyebrow && (
        <span
          className={cn(
            "eyebrow",
            eyebrowColor === "gold" ? "eyebrow-gold" : ""
          )}
          style={{ marginBottom: "0.75rem" }}
        >
          {eyebrow}
        </span>
      )}

      <h2
        className="text-h2"
        style={{
          color: theme === "light" ? "var(--brand-navy)" : "#FFFFFF",
          lineHeight: "1.15",
          margin: 0,
        }}
      >
        {title}{" "}
        {titleHighlight && (
          <span
            className={
              eyebrowColor === "gold" ? "text-gradient-gold" : "text-gradient-teal"
            }
          >
            {titleHighlight}
          </span>
        )}
      </h2>

      {description && (
        <p
          className="text-body-lg"
          style={{
            marginTop: "1rem",
            maxWidth: "640px",
            color:
              theme === "light"
                ? "var(--light-text-secondary)"
                : "var(--color-text-secondary)",
          }}
        >
          {description}
        </p>
      )}
    </div>
  );
}
