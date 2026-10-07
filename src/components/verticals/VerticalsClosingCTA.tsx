"use client";

import React from "react";
import Link from "next/link";
import { Compass, GraduationCap, HeartPulse, ArrowRight, Mail } from "lucide-react";
import { FadeIn, SlideUp } from "@/components/animation/Reveal";

export const VerticalsClosingCTA: React.FC = () => {
  return (
    <section 
      id="verticals-cta"
      aria-labelledby="cta-heading"
      className="relative py-28 md:py-36 bg-[#02050c] overflow-hidden border-t border-white/[0.08]"
    >
      {/* Cinematic ambient background glow */}
      <div 
        aria-hidden="true" 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-t from-blue-700/15 via-amber-500/10 to-transparent rounded-full blur-[140px] pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative p-8 sm:p-14 lg:p-20 rounded-3xl bg-slate-900/60 border border-white/10 backdrop-blur-2xl shadow-2xl text-center overflow-hidden">
          {/* Subtle decorative grid background */}
          <div 
            aria-hidden="true" 
            className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" 
          />

          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold tracking-wider uppercase mb-6">
              <span>Section 09</span>
              <span className="w-1 h-1 rounded-full bg-amber-400" />
              <span>Next Steps</span>
            </div>
          </FadeIn>

          <SlideUp delay={0.1}>
            <h2 
              id="cta-heading"
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white tracking-tight leading-tight max-w-4xl mx-auto"
            >
              Explore the Businesses Shaping the Euro Asia Group
            </h2>
          </SlideUp>

          <SlideUp delay={0.2}>
            <p className="mt-6 text-base sm:text-lg text-slate-300 font-sans leading-relaxed max-w-2xl mx-auto">
              From fourteen years of proven destination management to evolving academic linkages and dedicated healthcare facilitation, discover how our specialized divisions deliver excellence worldwide.
            </p>
          </SlideUp>

          {/* Differentiated Three CTA Buttons (Not identical hierarchy) */}
          <SlideUp delay={0.3}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-3xl mx-auto">
              {/* Primary CTA (Travel - Established Pillar, Warm Gold Glow) */}
              <Link
                href="/business-verticals/travel/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-sm tracking-wide shadow-xl shadow-amber-500/20 transition-all transform hover:-translate-y-0.5"
              >
                <Compass className="w-4 h-4 text-slate-950" />
                <span>Explore Travel</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {/* Secondary CTA (Education - Cyan/Teal border & glass) */}
              <Link
                href="/business-verticals/education/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-teal-500/15 hover:bg-teal-500/25 border border-teal-400/40 text-teal-200 font-semibold text-sm tracking-wide transition-all transform hover:-translate-y-0.5"
              >
                <GraduationCap className="w-4 h-4 text-teal-300" />
                <span>Explore Education</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {/* Tertiary CTA (Healthcare - Clean subtle glass) */}
              <Link
                href="/business-verticals/healthcare/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white font-medium text-sm tracking-wide transition-all transform hover:-translate-y-0.5"
              >
                <HeartPulse className="w-4 h-4 text-blue-300" />
                <span>Explore Healthcare</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </SlideUp>

          {/* Direct Corporate Liaison Inquiry Bridge */}
          <FadeIn delay={0.4}>
            <div className="mt-12 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-center gap-3 text-xs text-slate-400 font-sans">
              <span>Have an institutional partnership or enterprise query?</span>
              <Link
                href="/enquire/"
                className="inline-flex items-center gap-1.5 font-semibold text-amber-300 hover:text-amber-200 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Submit Group Inquiry</span>
                <span>→</span>
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
