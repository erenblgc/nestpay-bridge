"use client";

import React from "react";
import { Fingerprint, Landmark, PieChart } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function HowItWorks() {
  const { t } = useLanguage();
  const h = t.how;

  const steps = [
    {
      num: "01",
      icon: Landmark,
      title: h.step1Title,
      body: h.step1Body,
    },
    {
      num: "02",
      icon: Fingerprint,
      title: h.step2Title,
      body: h.step2Body,
    },
    {
      num: "03",
      icon: PieChart,
      title: h.step3Title,
      body: h.step3Body,
    },
  ];

  return (
    <section className="mx-auto max-w-[1440px] px-4 pt-14 sm:px-8 sm:pt-18 lg:px-10">
      <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono-num text-xs font-bold uppercase tracking-[0.16em] text-[#B8913E]">
            {h.eyebrow}
          </span>
          <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#111C17] sm:text-3xl">
            {h.title}
          </h2>
        </div>
      </div>

      {/* Bridge-span connected 3 architectural piers */}
      <div className="relative">
        {/* Horizontal brass bridge railing connector on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-8 hidden h-[2px] bg-gradient-to-r from-[#0F2F21]/15 via-[#B8913E]/65 to-[#0F2F21]/15 md:block"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="arch-card relative overflow-hidden rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5"
              >
                {/* Brass architectural top trim */}
                <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0F2F21] via-[#B8913E] to-[#0F2F21] opacity-85" />

                <div className="mb-5 flex items-center justify-between pt-1">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#B8913E]/40 bg-[#0F2F21] font-mono-num text-xs font-extrabold text-[#F3D999] shadow-sm">
                    {step.num}
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2DFD5] bg-[#F6F4EE] text-[#0F2F21]">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>

                <h3 className="font-heading text-lg font-bold text-[#111C17]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#55635C]">
                  {step.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
