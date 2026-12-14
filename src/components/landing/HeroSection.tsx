"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, RefreshCw, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { useRates } from "@/hooks/useRates";

const PRESET_AMOUNTS = [200, 400, 800];

export function HeroSection() {
  const { t } = useLanguage();
  const { rates, formatConverted, source, loading, refresh } = useRates();
  const h = t.hero;

  const [monthlyUsdc, setMonthlyUsdc] = useState<number>(400);
  const weeklyUsdc = monthlyUsdc / 4;

  return (
    <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-10">
      <div className="arch-dark-panel relative overflow-hidden rounded-[26px] border border-[#0A2218] p-6 text-[#F6F4EE] shadow-[0_28px_64px_-12px_rgba(10,34,24,0.34)] sm:p-10 lg:p-14">
        {/* Top brass bridge rail accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#B8913E] to-transparent opacity-75"
        />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: 3D Bridge Emblem + Bold Editorial Headline */}
          <div className="lg:col-span-7">
            <div className="mb-7 flex items-center gap-5">
              {/* Sculpted 3D Bridge Showcase */}
              <div className="group relative shrink-0 [perspective:900px]">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-2 inset-x-3 h-3.5 rounded-full bg-black/55 blur-md"
                />
                <div className="relative h-28 w-28 overflow-hidden rounded-2xl border border-[#B8913E]/65 bg-[#0E2A1E] shadow-[0_18px_36px_rgba(4,14,10,0.6),inset_0_1px_0_rgba(246,244,238,0.16)] transition-transform duration-300 ease-out group-hover:[transform:rotateY(-8deg)_rotateX(5deg)_translateY(-3px)] sm:h-32 sm:w-32">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/nestpay-logo.jpg"
                    alt="NestPay 3D Arch Bridge"
                    className="h-full w-full scale-110 object-cover"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-mono-num text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3D999]">
                  Stellar Testnet · Escrow Bridge
                </div>
                <div className="font-heading text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                  NestPay
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-num text-[11.5px] text-[#F6F4EE]/70">
                  <span>~4s {h.metricFinality}</span>
                  <span className="text-[#B8913E]">·</span>
                  <span>$0.00001 {h.metricFee}</span>
                </div>
              </div>
            </div>

            <h1 className="font-heading text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.55rem]">
              <span className="block">{h.titleLead}</span>
              <span className="mt-1.5 block text-[#F3D999]">
                {h.titleAccent}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F6F4EE]/80 sm:text-lg">
              {h.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                href="/app"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#F6F4EE] px-7 py-4 text-base font-bold text-[#0F2F21] shadow-[0_10px_24px_rgba(4,14,10,0.35)] transition-all hover:-translate-y-0.5 hover:bg-white"
              >
                {h.ctaApp}
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/ledger"
                className="inline-flex items-center gap-2 rounded-xl border border-[#F6F4EE]/28 bg-[#0A2218]/45 px-6 py-4 text-base font-semibold text-[#F6F4EE] transition-all hover:border-[#B8913E]/70 hover:bg-[#0A2218]/80"
              >
                {h.ctaLedger}
                <ExternalLink className="h-4 w-4 text-[#F3D999]" />
              </Link>
            </div>
          </div>

          {/* Right: Architectural Live Bridge & Real-Time FX Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#B8913E]/35 bg-[#F6F4EE] text-[#111C17] shadow-[0_24px_52px_rgba(4,14,10,0.48)]">
              {/* Brass top trim */}
              <div className="h-1 w-full bg-gradient-to-r from-[#0F2F21] via-[#B8913E] to-[#0F2F21]" />

              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 border-b border-[#E2DFD5] pb-3.5">
                  <span className="font-heading text-sm font-bold text-[#0F2F21]">
                    {h.receiptTitle}
                  </span>
                  <button
                    type="button"
                    onClick={refresh}
                    title="Refresh live rates"
                    className="inline-flex items-center gap-1 rounded-full border border-[#0F2F21]/15 bg-white px-2.5 py-1 font-mono-num text-[10.5px] font-semibold text-[#0F2F21] transition-colors hover:border-[#0F2F21] cursor-pointer"
                  >
                    <RefreshCw
                      className={`h-3 w-3 ${loading ? "animate-spin" : ""}`}
                    />
                    <span>
                      {source === "reflector-testnet"
                        ? h.oracleLive
                        : h.oracleFallback}
                    </span>
                  </button>
                </div>

                {/* Preset amount selector */}
                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#55635C]">
                    {h.parentLocks}
                  </span>
                  <div className="inline-flex rounded-lg border border-[#E2DFD5] bg-white p-0.5">
                    {PRESET_AMOUNTS.map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setMonthlyUsdc(amt)}
                        className={`rounded-md px-2.5 py-1 font-mono-num text-xs font-bold transition-colors cursor-pointer ${
                          monthlyUsdc === amt
                            ? "bg-[#0F2F21] text-[#F6F4EE]"
                            : "text-[#55635C] hover:text-[#111C17]"
                        }`}
                      >
                        ${amt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-3.5 space-y-2.5 border-b border-[#E2DFD5] pb-4 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[#55635C]">{h.weeklyTranche}</span>
                    <span className="font-mono-num text-base font-extrabold text-[#0F2F21]">
                      {weeklyUsdc.toFixed(2)} USDC
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-[#B8913E]/35 bg-[#B8913E]/12 px-3.5 py-2.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A5C18]">
                      <Sparkles className="h-3.5 w-3.5 text-[#B8913E]" />
                      {h.swiftSaved}
                    </span>
                    <span className="font-mono-num text-xs font-extrabold text-[#0F2F21]">
                      {h.swiftSavedValue}
                    </span>
                  </div>
                </div>

                {/* Live Current Unit Exchange Rates + Converted Tranche */}
                <div className="mt-4">
                  <div className="mb-2.5 flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-[#111C17]">
                      {h.liveEquivalent} ({weeklyUsdc} USDC)
                    </span>
                    <span className="font-mono-num text-[#55635C]">
                      1 USDC Spot
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 font-mono-num">
                    <div className="rounded-xl border border-[#E2DFD5] bg-white px-2.5 py-2.5 text-center">
                      <div className="text-[10px] font-semibold text-[#55635C]">
                        1$ = ₺{rates.TRY.toFixed(2)}
                      </div>
                      <div className="mt-1 text-xs font-extrabold text-[#0F2F21]">
                        {formatConverted(weeklyUsdc, "TRY")}
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#E2DFD5] bg-white px-2.5 py-2.5 text-center">
                      <div className="text-[10px] font-semibold text-[#55635C]">
                        1$ = €{rates.EUR.toFixed(3)}
                      </div>
                      <div className="mt-1 text-xs font-extrabold text-[#0F2F21]">
                        {formatConverted(weeklyUsdc, "EUR")}
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#E2DFD5] bg-white px-2.5 py-2.5 text-center">
                      <div className="text-[10px] font-semibold text-[#55635C]">
                        1$ = ${Math.round(rates.CLP)}
                      </div>
                      <div className="mt-1 text-xs font-extrabold text-[#0F2F21]">
                        {formatConverted(weeklyUsdc, "CLP")}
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
