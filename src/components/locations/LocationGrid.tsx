"use client";

import React from "react";
import { OFFICE_LOCATIONS } from "@/data/locations";
import { LocationCard } from "@/components/locations/LocationCard";
import { SlideUp } from "@/components/animation/Reveal";

export interface LocationGridProps {
  className?: string;
}

export function LocationGrid({ className = "" }: LocationGridProps) {
  return (
    <div className={`ea-office-grid-2x2 ${className}`}>
      {OFFICE_LOCATIONS.map((location, idx) => (
        <SlideUp key={location.id} delay={0.08 * (idx + 1)}>
          <LocationCard location={location} />
        </SlideUp>
      ))}
    </div>
  );
}
