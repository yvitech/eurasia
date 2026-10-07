"use client";

import React from "react";
import Link from "next/link";
import { Compass, GraduationCap, HeartPulse, ArrowUpRight } from "lucide-react";
import { FadeIn, SlideUp } from "@/components/animation/Reveal";

interface JourneyItem {
  id: string;
  vertical: string;
  conceptWord: string;
  humanNeed: string;
  description: string;
  focusPoint: string;
  icon: React.ElementType;
  href: string;
  accentColor: string;
  tagColor: string;
  lineGradient: string;
}

const JOURNEYS: JourneyItem[] = [
  {
    id: "travel",
    vertical: "Travel & Tourism",
    conceptWord: "EXPLORE",
    humanNeed: "Human Need: Discovery & Global Connection",
    description:
      "Fulfilling the fundamental aspiration to discover international destinations with frictionless logistical care, cultural immersion, and bespoke hospitality.",
    focusPoint: "Seamless international mobility across Southeast Asia and the UK.",
    icon: Compass,
    href: "/business-verticals/travel/",
    accentColor: "from-amber-300 via-amber-400 to-amber-600",
    tagColor: "bg-amber-400/10 text-amber-300 border-amber-400/20",
    lineGradient: "from-amber-400/50 via-amber-500/20 to-transparent",
  },
  {
    id: "education",
    vertical: "Education",
    conceptWord: "LEARN",
    humanNeed: "Human Need: Knowledge & Institutional Growth",
    description:
      "Addressing the ambition of students and institutions to expand intellectual horizons through transnational partnerships, curriculum links, and academic exchange.",
    focusPoint: "Transnational academic pathways and executive leadership development.",
    icon: GraduationCap,
    href: "/business-verticals/education/",
    accentColor: "from-teal-300 via-teal-400 to-teal-600",
    tagColor: "bg-teal-400/10 text-teal-300 border-teal-400/20",
    lineGradient: "from-teal-400/50 via-teal-500/20 to-transparent",
  },
  {
    id: "healthcare",
    vertical: "Healthcare",
    conceptWord: "CARE",
    humanNeed: "Human Need: Health, Healing & Peace of Mind",
    description:
      "Supporting individuals during critical health moments through compassionate cross-border medical coordination, second opinions, and tranquil convalescence arrangements.",
    focusPoint: "Dignified patient facilitation and restorative wellness retreats.",
    icon: HeartPulse,
    href: "/business-verticals/healthcare/",
    accentColor: "from-sky-300 via-blue-400 to-blue-600",
    tagColor: "bg-blue-400/10 text-blue-300 border-blue-400/20",
    lineGradient: "from-blue-400/50 via-blue-500/20 to-transparent",
  },
];

export const DifferentJourneys: React.FC = () => {
  return (
    <section 
      id="different-journeys"
      aria-labelledby="journeys-heading"
      className="relative py-28 md:py-36 bg-[#040812] overflow-hidden border-t border-white/[0.06]"
    >
      {/* Ambient background light */}
      <div 
        aria-hidden="true" 
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[850px] h-[450px] bg-blue-900/10 rounded-full blur-[160px] pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold tracking-wider uppercase mb-5">
              <span>Section 06</span>
              <span className="w-1 h-1 rounded-full bg-blue-400" />
              <span>Human Spheres</span>
            </div>
          </FadeIn>
          <SlideUp delay={0.1}>
            <h2 
              id="journeys-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight leading-tight"
            >
              Different Journeys, Same Standard
            </h2>
          </SlideUp>
          <SlideUp delay={0.2}>
            <p className="mt-4 text-base sm:text-lg text-slate-300 font-sans leading-relaxed">
              Every vertical serves a distinct human dimension—movement, intellect, or wellbeing. Yet every touchpoint is united by Euro Asia Group&apos;s rigorous commitment to trust and flawless delivery.
            </p>
          </SlideUp>
        </div>

        {/* 3 Storytelling Columns with animated vertical lines and oversized typography */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10 relative">
          {JOURNEYS.map((journey, idx) => {
            const Icon = journey.icon;
            return (
              <SlideUp key={journey.id} delay={0.15 + idx * 0.1}>
                <div className="group relative flex flex-col justify-between h-full p-8 sm:p-10 rounded-3xl bg-slate-900/40 border border-white/[0.08] hover:border-white/20 transition-all duration-500 hover:shadow-2xl overflow-hidden">
                  {/* Subtle top indicator bar */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${journey.accentColor} opacity-70 group-hover:opacity-100 transition-opacity`} />
                  
                  {/* Animated subtle vertical line accent in the background */}
                  <div 
                    aria-hidden="true" 
                    className={`absolute right-6 top-10 bottom-10 w-px bg-gradient-to-b ${journey.lineGradient} pointer-events-none opacity-40 group-hover:opacity-80 transition-opacity`} 
                  />

                  <div>
                    {/* Top Meta */}
                    <div className="flex items-center justify-between mb-8">
                      <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <span className={`text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border ${journey.tagColor}`}>
                        0{idx + 1} • {journey.vertical}
                      </span>
                    </div>

                    {/* Conceptual Positioning Word */}
                    <div className="mb-4">
                      <span className={`block text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tighter bg-gradient-to-br ${journey.accentColor} bg-clip-text text-transparent group-hover:tracking-normal transition-all duration-300`}>
                        {journey.conceptWord}
                      </span>
                    </div>

                    {/* Human Need Tag */}
                    <div className="text-xs uppercase font-mono tracking-widest text-slate-400 font-semibold mb-4">
                      {journey.humanNeed}
                    </div>

                    {/* Description */}
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans mb-6">
                      {journey.description}
                    </p>

                    {/* Focus Point */}
                    <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 mb-8">
                      <div className="text-[11px] uppercase tracking-wider text-slate-400 font-mono mb-1">
                        Operational Focus
                      </div>
                      <p className="text-xs text-slate-200 font-medium">
                        {journey.focusPoint}
                      </p>
                    </div>
                  </div>

                  {/* Explore Link */}
                  <div className="pt-4 border-t border-white/[0.06]">
                    <Link
                      href={journey.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-amber-300 transition-colors"
                    >
                      <span>Explore {journey.vertical}</span>
                      <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              </SlideUp>
            );
          })}
        </div>

        {/* Conceptual disclaimer/clarification note as requested in guidelines */}
        <FadeIn delay={0.3}>
          <div className="mt-12 text-center">
            <p className="text-xs text-slate-300 max-w-xl mx-auto font-sans leading-relaxed">
              Conceptual positioning terms represent core human mobility dimensions addressed across group operations and reflect unified standards rather than official independent slogans.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
