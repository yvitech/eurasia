"use client";

import React from "react";
import { Compass, GraduationCap, HeartPulse, CheckCircle2, ShieldCheck, Sparkles, Target, Zap, TrendingUp } from "lucide-react";
import { FadeIn, SlideUp } from "@/components/animation/Reveal";

interface StandardItem {
  name: string;
  category: string;
  description: string;
  icon: React.ElementType;
  accent: string;
}

const STANDARDS: StandardItem[] = [
  {
    name: "Excellence",
    category: "Verified Value",
    description: "Rigorous execution standards across bespoke itineraries, academic curricula, and healthcare journeys.",
    icon: Sparkles,
    accent: "from-amber-400 to-amber-600",
  },
  {
    name: "Trust",
    category: "Verified Value",
    description: "Built upon dependable corporate stewardship, transparent delivery, and ethical cross-border operations.",
    icon: ShieldCheck,
    accent: "from-blue-400 to-indigo-500",
  },
  {
    name: "Customer Focus",
    category: "Verified Value",
    description: "Prioritizing individual and institutional needs—from leisure groups and scholars to recovering patients.",
    icon: Target,
    accent: "from-teal-400 to-emerald-500",
  },
  {
    name: "Innovation",
    category: "Verified Value",
    description: "Modern logistical workflows and dynamic coordination models linking key Asian destinations with Europe.",
    icon: Zap,
    accent: "from-purple-400 to-indigo-400",
  },
  {
    name: "Responsiveness",
    category: "Verified Value",
    description: "Agile on-the-ground support teams capable of adapting swiftly to dynamic global requirements.",
    icon: CheckCircle2,
    accent: "from-sky-400 to-blue-500",
  },
  {
    name: "Sustainable Growth",
    category: "Verified Value",
    description: "Disciplined expansion focused on long-term value creation rather than speculative enterprise volume.",
    icon: TrendingUp,
    accent: "from-emerald-400 to-teal-500",
  },
];

export const VerticalsSharedStandards: React.FC = () => {
  return (
    <section 
      id="shared-standards"
      aria-labelledby="shared-standards-heading"
      className="relative py-28 md:py-36 bg-[#070b14] overflow-hidden border-t border-white/[0.06]"
    >
      {/* Background ambient lighting */}
      <div 
        aria-hidden="true" 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-r from-blue-600/10 via-amber-500/10 to-teal-500/10 rounded-full blur-[140px] pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold tracking-wider uppercase mb-5">
              <span>Section 05</span>
              <span className="w-1 h-1 rounded-full bg-amber-400" />
              <span>Unifying Governance</span>
            </div>
          </FadeIn>
          <SlideUp delay={0.1}>
            <h2 
              id="shared-standards-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight leading-tight"
            >
              What Connects the Businesses
            </h2>
          </SlideUp>
          <SlideUp delay={0.2}>
            <p className="mt-4 text-base sm:text-lg text-slate-300 font-sans leading-relaxed">
              While each vertical addresses a distinct sphere of global human mobility, all three are governed by a singular Euro Asia standard of operational integrity, personal care, and professional delivery.
            </p>
          </SlideUp>
        </div>

        {/* Visual Convergence Diagram */}
        <SlideUp delay={0.25}>
          <div className="relative mb-20 p-8 sm:p-12 rounded-3xl bg-slate-900/60 border border-white/10 backdrop-blur-xl shadow-2xl overflow-hidden">
            {/* Background geometric accents */}
            <div aria-hidden="true" className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />
            <div aria-hidden="true" className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-teal-500/5 blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-7 gap-6 items-center">
              {/* Left Column: The 3 Verticals */}
              <div className="lg:col-span-3 space-y-4">
                <div className="text-xs uppercase font-mono tracking-widest text-slate-400 font-semibold mb-2">
                  Three Specialized Disciplines
                </div>
                
                {/* Vertical 1 */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/5 hover:border-amber-400/30 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Travel & Tourism</div>
                    <div className="text-xs text-slate-400">Destination management & VIP ground journeys</div>
                  </div>
                </div>

                {/* Vertical 2 */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/5 hover:border-teal-400/30 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Education</div>
                    <div className="text-xs text-slate-400">Institutional linkages & international learning</div>
                  </div>
                </div>

                {/* Vertical 3 */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/5 hover:border-blue-400/30 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                    <HeartPulse className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Healthcare</div>
                    <div className="text-xs text-slate-400">Medical facilitation & recuperation travel</div>
                  </div>
                </div>
              </div>

              {/* Center Column: Convergence Vectors / Graphic */}
              <div className="lg:col-span-1 flex flex-col items-center justify-center py-4 lg:py-0">
                <div className="hidden lg:flex flex-col items-center gap-2">
                  <div className="w-px h-12 bg-gradient-to-b from-transparent via-amber-400/60 to-white/80" />
                  <div className="w-7 h-7 rounded-full bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300 text-xs font-mono">
                    →
                  </div>
                  <div className="w-px h-12 bg-gradient-to-b from-white/80 via-teal-400/60 to-transparent" />
                </div>
                <div className="lg:hidden flex items-center justify-center gap-2 my-2">
                  <div className="h-px w-12 bg-gradient-to-r from-transparent via-amber-400/60 to-white/80" />
                  <div className="w-7 h-7 rounded-full bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300 text-xs font-mono">
                    ↓
                  </div>
                  <div className="h-px w-12 bg-gradient-to-r from-white/80 via-teal-400/60 to-transparent" />
                </div>
              </div>

              {/* Right Column: Euro Asia Standard */}
              <div className="lg:col-span-3 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-amber-500/10 via-slate-800/80 to-blue-500/10 border border-amber-400/30 relative overflow-hidden">
                <div className="text-xs uppercase font-mono tracking-widest text-amber-300 font-semibold mb-2">
                  Singular Group Benchmark
                </div>
                <div className="text-2xl font-bold font-heading text-white mb-3">
                  The Euro Asia Standard
                </div>
                <p className="text-sm text-slate-300 font-sans leading-relaxed mb-5">
                  Regardless of sector, every client engagement benefits from unified group leadership, strict ethical oversight, dedicated local ground coordination, and dependable accountability across international borders.
                </p>
                <div className="inline-flex items-center gap-2 text-xs font-medium text-amber-200 bg-amber-400/10 px-3 py-1.5 rounded-lg border border-amber-400/20">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  Verified Corporate Values System
                </div>
              </div>
            </div>
          </div>
        </SlideUp>

        {/* 6 Core Verified Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STANDARDS.map((std, idx) => {
            const Icon = std.icon;
            return (
              <SlideUp key={std.name} delay={0.1 + idx * 0.05}>
                <div className="group relative p-6 sm:p-7 rounded-2xl bg-slate-900/40 border border-white/[0.08] hover:border-amber-400/40 hover:bg-slate-900/70 transition-all duration-300 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${std.accent} bg-opacity-10 border border-white/10 flex items-center justify-center text-white shadow-inner`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 px-2 py-0.5 rounded bg-white/[0.04]">
                        {std.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold font-heading text-white mb-2 group-hover:text-amber-300 transition-colors">
                      {std.name}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed font-sans">
                      {std.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400 font-mono">
                    <span>Euro Asia Standard</span>
                    <span className="text-amber-400/70 font-semibold">Active #0{idx + 1}</span>
                  </div>
                </div>
              </SlideUp>
            );
          })}
        </div>
      </div>
    </section>
  );
};
