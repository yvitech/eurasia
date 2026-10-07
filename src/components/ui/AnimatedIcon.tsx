"use client";

import React from "react";
import {
  Compass,
  GraduationCap,
  HeartPulse,
  Globe,
  Handshake,
  Lightbulb,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  MapPin,
  Mail,
  Phone,
  Building2,
  Calendar,
  Users,
  Award,
  CheckCircle2,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const ICON_REGISTRY = {
  // Brand & Verticals
  travel: Compass,
  education: GraduationCap,
  healthcare: HeartPulse,
  global: Globe,
  partnership: Handshake,
  innovation: Lightbulb,
  trust: ShieldCheck,

  // Navigation & UI
  arrowRight: ArrowRight,
  arrowUpRight: ArrowUpRight,
  chevronDown: ChevronDown,
  menu: Menu,
  close: X,

  // Meta & Information
  mapPin: MapPin,
  mail: Mail,
  phone: Phone,
  office: Building2,
  calendar: Calendar,
  users: Users,
  award: Award,
  check: CheckCircle2,
  sparkles: Sparkles,
};

export type IconKey = keyof typeof ICON_REGISTRY;

export interface AnimatedIconProps {
  name: IconKey;
  size?: number;
  strokeWidth?: number;
  className?: string;
  glow?: boolean;
}

export function AnimatedIcon({
  name,
  size = 22,
  strokeWidth = 1.75,
  className,
  glow = false,
}: AnimatedIconProps) {
  const IconComponent: LucideIcon = ICON_REGISTRY[name] || Globe;

  return (
    <span
      className={cn(
        "ea-icon-wrapper",
        glow && "ea-icon-wrapper--glow",
        className
      )}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "transform 250ms var(--ease-out-smooth)",
      }}
    >
      <IconComponent
        size={size}
        strokeWidth={strokeWidth}
        className="ea-icon"
        aria-hidden="true"
      />
    </span>
  );
}
