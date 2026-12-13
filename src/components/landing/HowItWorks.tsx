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
    <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-20">
      <div className="mb-8">
        <span className="font-mono-num text-xs font-bold uppercase tracking-widest text-[#B8913E]">
          {h.eyebrow}
        </span>
        <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#111C17] sm:text-3xl">
          {h.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.num}
              className="rounded-2xl border border-[#E2DFD5] bg-white p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-lg bg-[#0F2F21] px-2.5 py-1 font-mono-num text-xs font-bold text-[#F6F4EE]">
                  {step.num}
                </span>
                <Icon className="h-5 w-5 text-[#0F2F21]" />
              </div>
              <h3 className="font-heading text-lg font-bold text-[#111C17]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#55635C]">
                {step.body}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
