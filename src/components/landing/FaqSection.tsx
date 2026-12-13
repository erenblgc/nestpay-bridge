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
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Accordion FAQ */}
        <div className="lg:col-span-7">
          <span className="font-mono-num text-xs font-bold uppercase tracking-widest text-[#B8913E]">
            {f.eyebrow}
          </span>
          <h2 className="mt-2 mb-6 font-heading text-2xl font-extrabold text-[#111C17] sm:text-3xl">
            {f.title}
          </h2>

          <div className="space-y-3">
            {f.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl border border-[#E2DFD5] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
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
                    <div className="border-t border-[#E2DFD5] px-5 py-4 text-sm leading-relaxed text-[#55635C]">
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
          <div className="rounded-2xl border border-[#E2DFD5] bg-white p-6">
            <h3 className="font-heading text-lg font-bold text-[#111C17]">
              {f.demoTitle}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#55635C]">
              {f.demoSubtitle}
            </p>

            <div className="mt-5 flex aspect-video flex-col items-center justify-center rounded-xl border border-[#0A2218] bg-[#0F2F21] p-6 text-center text-[#F6F4EE]">
              <PlayCircle className="h-12 w-12 text-[#B8913E]" />
              <p className="mt-3 text-sm font-semibold text-white">
                NestPay Testnet Demo
              </p>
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
