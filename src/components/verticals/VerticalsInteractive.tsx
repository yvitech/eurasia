"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Compass, GraduationCap, HeartPulse, ArrowRight, CheckCircle2 } from "lucide-react";
import { FadeIn, SlideUp } from "@/components/animation/Reveal";

interface InteractiveVertical {
  id: string;
  name: string;
  subtitle: string;
  tag: string;
  image: string;
  alt: string;
  accentGradient: string;
  glowColor: string;
  description: string;
  highlights: string[];
  href: string;
  icon: React.ElementType;
}

const VERTICAL_PANELS: InteractiveVertical[] = [
  {
    id: "travel",
    name: "Travel & Tourism",
    subtitle: "DMC & Ground Experiences",
    tag: "Established Division",
    image: "/images/heroes/travel.jpg",
    alt: "Scenic Asian landscape representing Euro Asia travel operations",
    accentGradient: "from-amber-400 to-amber-600",
    glowColor: "rgba(245, 158, 11, 0.15)",
    description:
      "Backed by over 14 years of ground handling expertise, delivering curated inbound tours, luxury bespoke itineraries, and corporate MICE logistics across Vietnam, Bali, and the UK.",
    highlights: [
      "14+ years of verified DMC operational heritage",
      "Direct ground teams in Vietnam & Bali",
      "Corporate MICE & bespoke leisure programs",
    ],
    href: "/business-verticals/travel/",
    icon: Compass,
  },
  {
    id: "education",
    name: "Education",
    subtitle: "Global Academic Pathways",
    tag: "Foundation Pillar",
    image: "/images/heroes/education.jpg",
    alt: "Prestigious academic institution representing Euro Asia education initiatives",
    accentGradient: "from-teal-400 to-emerald-600",
    glowColor: "rgba(20, 184, 166, 0.15)",
    description:
      "Bridging international universities with emerging student cohorts through structured academic linkages, transnational curriculum partnerships, and executive leadership programs.",
    highlights: [
      "Cross-border university cooperation frameworks",
      "Curriculum alignment & dual-award support",
      "Executive & professional development modules",
    ],
    href: "/business-verticals/education/",
    icon: GraduationCap,
  },
  {
    id: "healthcare",
    name: "Healthcare",
    subtitle: "Cross-Border Medical Coordination",
    tag: "Foundation Pillar",
    image: "/images/heroes/healthcare.jpg",
    alt: "Modern sophisticated medical facility representing Euro Asia healthcare facilitation",
    accentGradient: "from-blue-400 to-indigo-600",
    glowColor: "rgba(59, 130, 246, 0.15)",
    description:
      "Facilitating trusted patient access to accredited international medical centers, specialized clinical opinions, and serene wellness convalescence retreats with dedicated multilingual care.",
    highlights: [
      "Specialist clinical referral coordination",
      "Bespoke wellness & post-operative recovery",
      "Compassionate end-to-end travel assistance",
    ],
    href: "/business-verticals/healthcare/",
    icon: HeartPulse,
  },
];

export const VerticalsInteractive: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const activeVertical = VERTICAL_PANELS[activeIndex];

  return (
    <section 
      id="vertical-interaction"
      aria-labelledby="interaction-heading"
      className="relative py-28 md:py-36 bg-[#030611] overflow-hidden border-t border-white/[0.06] transition-colors duration-700"
      style={{
        backgroundImage: `radial-gradient(ellipse at 50% 50%, ${activeVertical.glowColor} 0%, rgba(3, 6, 17, 0) 70%)`
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-slate-300 text-xs font-semibold tracking-wider uppercase mb-5">
              <span>Section 07</span>
              <span className="w-1 h-1 rounded-full bg-amber-400" />
              <span>Interactive Focus</span>
            </div>
          </FadeIn>
          <SlideUp delay={0.1}>
            <h2 
              id="interaction-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight leading-tight"
            >
              Explore the Three Spheres
            </h2>
          </SlideUp>
          <SlideUp delay={0.2}>
            <p className="mt-4 text-base sm:text-lg text-slate-300 font-sans leading-relaxed">
              Hover or select each vertical below to inspect its operational domain, active scope, and core delivery capabilities.
            </p>
          </SlideUp>
        </div>

        {/* Desktop Interactive Expanding Showcase (Hidden on Mobile) */}
        <div className="hidden lg:flex gap-4 h-[560px] w-full">
          {VERTICAL_PANELS.map((item, index) => {
            const isActive = activeIndex === index;
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                role="region"
                aria-label={item.name}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                tabIndex={0}
                className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-700 ease-out border focus:outline-none focus:ring-2 focus:ring-amber-400/50 ${
                  isActive
                    ? "flex-[3.5] border-white/30 shadow-2xl"
                    : "flex-[1.2] border-white/10 hover:border-white/20 opacity-75 hover:opacity-90"
                }`}
              >
                {/* Background Image with Scale Animation */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1200px) 50vw, 33vw"
                    className={`object-cover transition-transform duration-1000 ease-out ${
                      isActive ? "scale-105 filter brightness-75" : "scale-100 filter brightness-50"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-[#050914]/70 to-transparent" />
                </div>

                {/* Animated Accent Line */}
                <div 
                  className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${item.accentGradient} transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`} 
                />

                {/* Content Overlay */}
                <div className="relative z-10 h-full p-8 flex flex-col justify-between">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-white transition-transform duration-300 ${isActive ? "scale-110" : ""}`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-300 px-3 py-1 rounded-full bg-slate-900/70 border border-white/10 backdrop-blur-sm">
                      {item.tag}
                    </span>
                  </div>

                  {/* Bottom Text Area */}
                  <div>
                    <div className={`transition-transform duration-500 ${isActive ? "-translate-y-2" : "translate-y-0"}`}>
                      <div className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold mb-1">
                        {item.subtitle}
                      </div>
                      <h3 className="text-2xl xl:text-3xl font-bold font-heading text-white mb-2">
                        {item.name}
                      </h3>
                    </div>

                    {/* Active Expanded Details */}
                    <div
                      className={`transition-all duration-500 overflow-hidden ${
                        isActive ? "max-h-80 opacity-100 mt-3" : "max-h-0 opacity-0 mt-0 pointer-events-none"
                      }`}
                    >
                      <p className="text-sm text-slate-200 font-sans leading-relaxed mb-5">
                        {item.description}
                      </p>

                      <ul className="space-y-2 mb-6">
                        {item.highlights.map((h, i) => (
                          <li key={i} className="flex items-center gap-2 text-xs text-slate-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-950 font-semibold text-xs tracking-wide hover:bg-amber-400 transition-colors shadow-lg"
                      >
                        <span>Explore {item.name}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    {/* Collapsed Hint for non-active panels */}
                    {!isActive && (
                      <div className="text-xs text-slate-400 font-mono mt-2 flex items-center gap-1.5">
                        <span>Click to expand</span>
                        <span>→</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile / Tablet Stacked Cards (Visible < lg) */}
        <div className="lg:hidden space-y-6">
          {VERTICAL_PANELS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="rounded-3xl overflow-hidden border border-white/10 bg-slate-900/60 shadow-xl relative"
              >
                {/* Background Image Banner */}
                <div className="relative h-48 w-full">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover filter brightness-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
                  
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <div className="w-10 h-10 rounded-xl bg-slate-900/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-white">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-300 px-2.5 py-1 rounded-full bg-slate-900/80 border border-white/10">
                      {item.tag}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 z-10">
                    <div className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
                      {item.subtitle}
                    </div>
                    <h3 className="text-2xl font-bold font-heading text-white">
                      {item.name}
                    </h3>
                  </div>
                </div>

                {/* Details Content */}
                <div className="p-6">
                  <p className="text-sm text-slate-300 font-sans leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={item.href}
                    className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] px-5 py-2.5 rounded-xl bg-white text-slate-950 font-semibold text-xs tracking-wide hover:bg-amber-400 transition-colors"
                  >
                    <span>Explore {item.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
