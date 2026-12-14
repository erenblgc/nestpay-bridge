"use client";

import React, { useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const YOUTUBE_VIDEO_ID = "CytKFzSOVUk";
const YOUTUBE_WATCH_URL = `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`;
const YOUTUBE_EMBED_URL = `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?rel=0`;

export function FaqSection() {
  const { t } = useLanguage();
  const f = t.faq;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-[1440px] px-4 pt-14 sm:px-8 sm:pt-18 lg:px-10">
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

        {/* Embedded YouTube Demo Video Card */}
        <div className="lg:col-span-5">
          <div className="arch-card rounded-2xl p-6">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-heading text-lg font-bold text-[#111C17]">
                {f.demoTitle}
              </h3>
              <a
                href={YOUTUBE_WATCH_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2F21] hover:underline"
              >
                {f.demoWatchYt}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#55635C]">
              {f.demoSubtitle}
            </p>

            <div className="mt-4 overflow-hidden rounded-xl border border-[#0A2218] bg-[#0E2A1E] shadow-sm">
              <div className="relative aspect-video w-full">
                <iframe
                  src={YOUTUBE_EMBED_URL}
                  title="NestPay — Cross-Border Student Allowance Bridge on Stellar (Demo)"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
