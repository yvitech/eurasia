"use client";

import React from "react";
import Link from "next/link";
import { Globe, MapPin, ArrowRight } from "lucide-react";
import { REGIONAL_HUBS } from "@/data/locations";
import { FadeIn, SlideUp } from "@/components/animation/Reveal";

export const GlobalReachPreview: React.FC = () => {
  return (
    <section 
      id="global-reach-preview"
      aria-labelledby="global-reach-heading"
      className="relative py-28 md:py-36 bg-[#040813] overflow-hidden border-t border-white/[0.06]"
    >
      {/* Background ambient lighting */}
      <div 
        aria-hidden="true" 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Context & Editorial */}
          <div className="lg:col-span-5 space-y-6">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold tracking-wider uppercase">
                <span>Section 08</span>
                <span className="w-1 h-1 rounded-full bg-blue-400" />
                <span>Global Footprint</span>
              </div>
            </FadeIn>

            <SlideUp delay={0.1}>
              <h2 
                id="global-reach-heading"
                className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight leading-tight"
              >
                Cross-Continent Operational Reach
              </h2>
            </SlideUp>

            <SlideUp delay={0.2}>
              <p className="text-base sm:text-lg text-slate-300 font-sans leading-relaxed">
                Euro Asia Group’s business verticals are anchored by strategic operating hubs across the Netherlands, India, Southeast Asia, Japan, and South Korea. These verified corporate desks and ground units provide direct local execution for our international clients and partners.
              </p>
            </SlideUp>

            {/* Verified Regional Nodes List */}
            <SlideUp delay={0.25}>
              <div className="grid grid-cols-2 gap-3 pt-2">
                {REGIONAL_HUBS.map((hub) => (
                  <div 
                    key={hub.city}
                    className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/10 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />
                      <span className="text-sm font-semibold text-white">{hub.city}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 font-sans line-clamp-1">
                      {hub.role}
                    </div>
                  </div>
                ))}
              </div>
            </SlideUp>

            <SlideUp delay={0.3}>
              <div className="pt-4">
                <Link
                  href="/global-presence/"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm tracking-wide shadow-lg shadow-blue-500/20 transition-all transform hover:-translate-y-0.5"
                >
                  <Globe className="w-4 h-4" />
                  <span>Explore Our Global Presence</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </SlideUp>
          </div>

          {/* Right Column: Stylized Minimalist Map Composition */}
          <div className="lg:col-span-7">
            <SlideUp delay={0.2}>
              <div className="relative p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-white/10 backdrop-blur-xl shadow-2xl overflow-hidden min-h-[380px] flex flex-col justify-between">
                {/* Visual coordinate map background SVG */}
                <div className="absolute inset-0 z-0 opacity-40">
                  <svg 
                    viewBox="0 0 1000 500" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-full object-cover"
                    aria-hidden="true"
                  >
                    {/* Subtle grid lines */}
                    <line x1="0" y1="125" x2="1000" y2="125" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                    <line x1="0" y1="250" x2="1000" y2="250" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
                    <line x1="0" y1="375" x2="1000" y2="375" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                    <line x1="250" y1="0" x2="250" y2="500" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                    <line x1="500" y1="0" x2="500" y2="500" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
                    <line x1="750" y1="0" x2="750" y2="500" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />

                    {/* Flight/Coordination curved trajectory lines connecting Netherlands -> Hyderabad -> Vietnam -> Bali -> Seoul -> Tokyo */}
                    <path
                      d="M 495 160 Q 580 180 675 255"
                      stroke="rgba(245, 158, 11, 0.4)"
                      strokeWidth="1.5"
                      strokeDasharray="6 6"
                      fill="none"
                    />
                    <path
                      d="M 675 255 Q 710 260 745 270"
                      stroke="rgba(20, 184, 166, 0.4)"
                      strokeWidth="1.5"
                      strokeDasharray="6 6"
                      fill="none"
                    />
                    <path
                      d="M 745 270 Q 760 305 775 340"
                      stroke="rgba(59, 130, 246, 0.4)"
                      strokeWidth="1.5"
                      strokeDasharray="6 6"
                      fill="none"
                    />
                    <path
                      d="M 745 270 Q 775 215 795 175"
                      stroke="rgba(20, 184, 166, 0.4)"
                      strokeWidth="1.5"
                      strokeDasharray="6 6"
                      fill="none"
                    />
                    <path
                      d="M 795 175 Q 830 190 865 215"
                      stroke="rgba(245, 158, 11, 0.4)"
                      strokeWidth="1.5"
                      strokeDasharray="6 6"
                      fill="none"
                    />

                    {/* Verified Node Markers */}
                    {REGIONAL_HUBS.map((hub) => (
                      <g key={hub.city}>
                        {/* Outer pulse circle */}
                        <circle
                          cx={hub.coordinates.x}
                          cy={hub.coordinates.y}
                          r="10"
                          fill="none"
                          stroke={hub.region === "Europe" ? "rgba(245, 158, 11, 0.6)" : "rgba(20, 184, 166, 0.6)"}
                          strokeWidth="1"
                          className="animate-ping"
                          style={{ transformOrigin: `${hub.coordinates.x}px ${hub.coordinates.y}px`, animationDuration: "3s" }}
                        />
                        {/* Main marker circle */}
                        <circle
                          cx={hub.coordinates.x}
                          cy={hub.coordinates.y}
                          r="5"
                          fill={hub.region === "Europe" ? "#F59E0B" : "#14B8A6"}
                        />
                        {/* City Label */}
                        <text
                          x={hub.coordinates.x + 12}
                          y={hub.coordinates.y + 4}
                          fill="#FFFFFF"
                          fontSize="13"
                          fontFamily="sans-serif"
                          fontWeight="600"
                        >
                          {hub.city}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>

                {/* Map Card Header Overlay */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-mono tracking-wider text-slate-300 uppercase">
                      Network Active • {REGIONAL_HUBS.length} Key Hubs
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 bg-white/[0.04] px-2.5 py-1 rounded-md border border-white/5">
                    Europe • India • SE &amp; East Asia
                  </span>
                </div>

                {/* Map Card Bottom Overlay */}
                <div className="relative z-10 pt-44 sm:pt-48">
                  <div className="p-4 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <div className="text-xs text-amber-300 font-semibold font-mono uppercase tracking-wider">
                        Operational Connectivity
                      </div>
                      <div className="text-sm text-slate-200 font-sans mt-0.5">
                        Direct liaison desks and localized ground execution.
                      </div>
                    </div>
                    <Link
                      href="/global-presence/"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-amber-300 transition-colors shrink-0"
                    >
                      <span>View Map Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </SlideUp>
          </div>
        </div>
      </div>
    </section>
  );
};
