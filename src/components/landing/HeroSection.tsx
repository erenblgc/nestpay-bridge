"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, ShieldCheck, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { useRates } from "@/hooks/useRates";

export function HeroSection() {
  const { t } = useLanguage();
  const { formatConverted, source } = useRates();
  const h = t.hero;

  return (
    <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
      <div className="rounded-2xl border border-[#0A2218] bg-[#0F2F21] p-6 text-[#F6F4EE] sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left copy */}
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#B8913E]/40 bg-[#B8913E]/16 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#F3D999]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{h.badge}</span>
            </div>

            <h1 className="font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
              {h.title}
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#F6F4EE]/80 sm:text-base">
              {h.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/app"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F6F4EE] px-5 py-3 text-sm font-bold text-[#0F2F21] transition-colors hover:bg-white"
              >
                {h.ctaApp}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/ledger"
                className="inline-flex items-center gap-2 rounded-xl border border-[#F6F4EE]/25 bg-transparent px-5 py-3 text-sm font-semibold text-[#F6F4EE] transition-colors hover:border-[#F6F4EE]/60 hover:bg-white/5"
              >
                {h.ctaLedger}
                <ExternalLink className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Live Bridge Preview Receipt Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E2DFD5] bg-[#F6F4EE] p-5 text-[#111C17] shadow-sm sm:p-6">
              <div className="flex items-center justify-between border-b border-[#E2DFD5] pb-3.5">
                <span className="font-heading text-sm font-bold text-[#0F2F21]">
                  {h.receiptTitle}
                </span>
                <span className="rounded-full bg-[#0F2F21]/10 px-2.5 py-0.5 font-mono-num text-[11px] font-semibold text-[#0F2F21]">
                  {h.receiptTag}
                </span>
              </div>

              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[#55635C]">{h.parentLocks}</span>
                  <span className="font-mono-num font-bold text-[#111C17]">
                    400.00 USDC
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#55635C]">{h.weeklyTranche}</span>
                  <span className="font-mono-num font-bold text-[#0F2F21]">
                    100.00 USDC
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#55635C]">{h.settlementSpeed}</span>
                  <span className="font-mono-num text-xs font-semibold text-[#111C17]">
                    {h.settlementValue}
                  </span>
                </div>

                {/* Highlighted Savings Row */}
                <div className="rounded-xl border border-[#B8913E]/35 bg-[#B8913E]/12 px-3.5 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A5C18]">
                      <Sparkles className="h-3.5 w-3.5 text-[#B8913E]" />
                      {h.swiftSaved}
                    </span>
                    <span className="font-mono-num text-sm font-extrabold text-[#0F2F21]">
                      {h.swiftSavedValue}
                    </span>
                  </div>
                </div>

                {/* Reflector Live Equivalent */}
                <div className="rounded-xl border border-[#E2DFD5] bg-white p-3.5">
                  <div className="mb-2 flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-[#55635C]">
                      {h.liveEquivalent} (100 USDC)
                    </span>
                    <span className="font-mono-num font-semibold text-[#1D4D37]">
                      {source === "reflector-testnet"
                        ? h.oracleLive
                        : h.oracleFallback}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 font-mono-num text-xs">
                    <div className="rounded-lg bg-[#F6F4EE] px-2.5 py-2 text-center">
                      <div className="text-[10px] text-[#55635C]">TRY</div>
                      <div className="mt-0.5 font-bold text-[#0F2F21]">
                        {formatConverted(100, "TRY")}
                      </div>
                    </div>
                    <div className="rounded-lg bg-[#F6F4EE] px-2.5 py-2 text-center">
                      <div className="text-[10px] text-[#55635C]">EUR</div>
                      <div className="mt-0.5 font-bold text-[#0F2F21]">
                        {formatConverted(100, "EUR")}
                      </div>
                    </div>
                    <div className="rounded-lg bg-[#F6F4EE] px-2.5 py-2 text-center">
                      <div className="text-[10px] text-[#55635C]">CLP</div>
                      <div className="mt-0.5 font-bold text-[#0F2F21]">
                        {formatConverted(100, "CLP")}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
