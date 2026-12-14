"use client";

import React, { useState } from "react";
import { ChevronDown, PlayCircle } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function FaqSection() {
  const { t } = useLanguage();
  const f = t.faq;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-20">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Clean Classic Accordion FAQ */}
        <div className="lg:col-span-7">
          <span className="font-mono-num text-xs font-bold uppercase tracking-[0.16em] text-[#B8913E]">
            {f.eyebrow}
          </span>
          <h2 className="mt-2 mb-5 font-heading text-2xl font-extrabold text-[#111C17] sm:text-3xl">
            {f.title}
          </h2>

          <div className="arch-card divide-y divide-[#E2DFD5] overflow-hidden rounded-2xl">
            {f.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F6F4EE]/50 cursor-pointer"
                  >
                    <span className="font-heading text-sm font-bold text-[#111C17]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#0F2F21] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#E2DFD5]/70 bg-[#F6F4EE]/45 px-5 py-3.5 text-sm leading-relaxed text-[#55635C]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Demo Video Card */}
        <div className="lg:col-span-5">
          <div className="arch-card rounded-2xl p-6">
            <h3 className="font-heading text-lg font-bold text-[#111C17]">
              {f.demoTitle}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#55635C]">
              {f.demoSubtitle}
            </p>

            <div className="arch-dark-panel mt-5 flex aspect-video flex-col items-center justify-center rounded-xl border border-[#0A2218] p-6 text-center text-[#F6F4EE]">
              <div className="mb-3 h-12 w-12 overflow-hidden rounded-xl border border-[#B8913E]/55 bg-[#0E2A1E] shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/nestpay-logo.jpg"
                  alt="NestPay Demo"
                  className="h-full w-full scale-115 object-cover"
                />
              </div>
              <div className="inline-flex items-center gap-1.5 text-sm font-bold text-white">
                <PlayCircle className="h-4 w-4 text-[#B8913E]" />
                <span>NestPay Testnet Demo</span>
              </div>
              <p className="mt-1 max-w-xs text-xs text-[#F6F4EE]/70">
                {f.demoPlaceholder}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
