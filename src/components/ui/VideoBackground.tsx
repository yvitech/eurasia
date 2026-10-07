"use client";

import React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface VideoBackgroundProps {
  src?: string;
  poster?: string;
  overlayOpacity?: number;
  className?: string;
  children?: React.ReactNode;
}

export function VideoBackground({
  src,
  poster,
  overlayOpacity = 0.65,
  className,
  children,
}: VideoBackgroundProps) {
  const shouldReduceMotion = useReducedMotion();
  const canPlay = !shouldReduceMotion && !!src;

  return (
    <div
      className={cn("ea-video-bg-container", className)}
      style={{ position: "relative", overflow: "hidden" }}
    >
      {canPlay && src ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={poster}
          className="ea-video-element"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        >
          <source src={src} type="video/mp4" />
        </video>
      ) : (
        poster && (
          <div
            className="ea-video-poster"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundImage: `url(${poster})`,
            }}
          />
        )
      )}

      {/* Atmospheric darkening overlay */}
      <div
        className="ea-video-overlay"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `linear-gradient(180deg, rgba(5, 8, 22, ${overlayOpacity}) 0%, rgba(5, 8, 22, ${overlayOpacity + 0.2}) 100%)`,
        }}
      />

      <div style={{ position: "relative", zIndex: 10, height: "100%" }}>
        {children}
      </div>
    </div>
  );
}
