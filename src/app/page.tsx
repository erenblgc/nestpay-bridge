"use client";

import React from "react";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { ForJudges } from "@/components/landing/ForJudges";
import { FaqSection } from "@/components/landing/FaqSection";
import { useLanguage } from "@/lib/i18n";

export default function HomePage() {
  const { t } = useLanguage();
  const s = t.strip;

  return (
    <div className="pb-12">
      <HeroSection />

      {/* Live Testnet Summary Strip */}
      <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#E2DFD5] bg-white p-4 sm:grid-cols-4 sm:p-5">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[#55635C]">
              {s.network}
            </div>
            <div className="mt-1 font-mono-num text-xs font-bold text-[#0F2F21] sm:text-sm">
              {s.networkVal}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[#55635C]">
              {s.escrow}
            </div>
            <div className="mt-1 text-xs font-bold text-[#111C17] sm:text-sm">
              {s.escrowVal}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[#55635C]">
              {s.onboarding}
            </div>
            <div className="mt-1 text-xs font-bold text-[#111C17] sm:text-sm">
              {s.onboardingVal}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[#55635C]">
              {s.oracle}
            </div>
            <div className="mt-1 text-xs font-bold text-[#0F2F21] sm:text-sm">
              {s.oracleVal}
            </div>
          </div>
        </div>
      </section>

      <HowItWorks />
      <ForJudges />
      <FaqSection />
    </div>
  );
}
