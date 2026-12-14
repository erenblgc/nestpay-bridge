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
    <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-10">
      <div className="relative overflow-hidden rounded-[24px] border border-[#0A2218] bg-[#0F2F21] p-6 text-[#F6F4EE] shadow-[0_24px_60px_rgba(10,34,24,0.22)] sm:p-10 lg:p-14">
        {/* Subtle architectural hairline accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B8913E]/60 to-transparent"
        />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Bold Editorial Headline + Prominent 3D Brand Showcase */}
          <div className="lg:col-span-7">
            {/* Top row: Prominent 3D Bridge Emblem + Badge */}
            <div className="mb-7 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <div className="group relative shrink-0 [perspective:900px]">
                {/* Architectural 3D plinth shadow */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-2.5 inset-x-3 h-4 rounded-full bg-[#05140E]/80 blur-md"
                />
                <div className="relative h-28 w-28 overflow-hidden rounded-2xl border-2 border-[#B8913E]/65 bg-[#0A2218] shadow-[0_18px_36px_rgba(5,18,12,0.55),inset_0_1px_0_rgba(246,244,238,0.18)] transition-transform duration-300 ease-out group-hover:[transform:rotateY(-8deg)_rotateX(5deg)_translateY(-3px)] sm:h-32 sm:w-32">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/nestpay-logo.jpg"
                    alt="NestPay 3D Arch Bridge"
                    className="h-full w-full scale-110 object-cover"
                  />
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#B8913E]/45 bg-[#B8913E]/16 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#F3D999]">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                  <span>{h.badge}</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1 font-mono-num text-xs text-[#F6F4EE]/75">
                  <span>
                    <strong className="text-[#F3D999]">~4s</strong> {h.metricFinality}
                  </span>
                  <span className="text-[#F6F4EE]/30">•</span>
                  <span>
                    <strong className="text-white">$0.00001</strong> {h.metricFee}
                  </span>
                  <span className="text-[#F6F4EE]/30">•</span>
                  <span>
                    <strong className="text-white">3×</strong> {h.metricTools}
                  </span>
                </div>
              </div>
            </div>

            {/* Large, High-Impact Editorial Headline */}
            <h1 className="font-heading text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem]">
              <span className="block">{h.titleLead}</span>
              <span className="mt-1.5 block text-[#F3D999]">
                {h.titleAccent}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F6F4EE]/82 sm:text-lg">
              {h.subtitle}
            </p>

            {/* Larger, Crisp CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                href="/app"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#F6F4EE] px-7 py-4 text-base font-bold text-[#0F2F21] shadow-[0_8px_24px_rgba(5,18,12,0.3)] transition-all hover:-translate-y-0.5 hover:bg-white"
              >
                {h.ctaApp}
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/ledger"
                className="inline-flex items-center gap-2 rounded-xl border border-[#F6F4EE]/30 bg-[#0A2218]/45 px-6 py-4 text-base font-semibold text-[#F6F4EE] transition-all hover:border-[#B8913E]/70 hover:bg-[#0A2218]/80"
              >
                {h.ctaLedger}
                <ExternalLink className="h-4 w-4 text-[#F3D999]" />
              </Link>
            </div>
          </div>

          {/* Right: Elevated Live Bridge Preview Receipt Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E2DFD5] bg-[#F6F4EE] p-5 text-[#111C17] shadow-[0_20px_48px_rgba(5,18,12,0.42)] sm:p-6">
              <div className="flex items-center justify-between gap-2 border-b border-[#E2DFD5] pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 overflow-hidden rounded-lg border border-[#B8913E]/45 bg-[#0F2F21]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/nestpay-logo.jpg"
                      alt="NestPay Emblem"
                      className="h-full w-full scale-115 object-cover"
                    />
                  </div>
                  <span className="font-heading text-sm font-bold text-[#0F2F21]">
                    {h.receiptTitle}
                  </span>
                </div>
                <span className="rounded-full bg-[#0F2F21]/10 px-2.5 py-0.5 font-mono-num text-[11px] font-semibold text-[#0F2F21]">
                  {h.receiptTag}
                </span>
              </div>

              <div className="mt-4 space-y-3.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[#55635C]">{h.parentLocks}</span>
                  <span className="font-mono-num text-base font-bold text-[#111C17]">
                    400.00 USDC
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#55635C]">{h.weeklyTranche}</span>
                  <span className="font-mono-num text-base font-bold text-[#0F2F21]">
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
                <div className="rounded-xl border border-[#B8913E]/40 bg-[#B8913E]/14 px-4 py-3">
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
                  <div className="mb-2.5 flex items-center justify-between text-[11px]">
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
