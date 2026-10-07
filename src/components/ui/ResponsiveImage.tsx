"use client";

import React, { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ResponsiveImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  priority?: boolean;
  hoverZoom?: boolean;
  aspectRatio?: "16/9" | "4/3" | "1/1" | "21/9" | "3/4";
  className?: string;
  overlay?: boolean;
}

export function ResponsiveImage({
  src,
  alt,
  width,
  height,
  fill = false,
  priority = false,
  hoverZoom = true,
  aspectRatio = "16/9",
  className,
  overlay = false,
}: ResponsiveImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={cn("ea-image-wrapper", className)}
      onMouseEnter={() => hoverZoom && setIsHovered(true)}
      onMouseLeave={() => hoverZoom && setIsHovered(false)}
      style={{
        position: "relative",
        overflow: "hidden",
        backgroundColor: "var(--bg-dark-elevated)",
        aspectRatio: fill ? undefined : aspectRatio,
      }}
    >
      <Image
        src={src}
        alt={alt}
        width={fill ? undefined : width || 800}
        height={fill ? undefined : height || 450}
        fill={fill}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        onLoad={() => setIsLoaded(true)}
        className="ea-image"
        style={{
          width: "100%",
          height: fill ? "100%" : "auto",
          objectFit: "cover",
          transition: "opacity 500ms ease, transform 500ms ease",
          transform: isHovered && hoverZoom ? "scale(1.04)" : "scale(1)",
          opacity: isLoaded ? 1 : 0.6,
        }}
      />

      {overlay && (
        <div
          className="ea-image-overlay"
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 60%)",
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
}
