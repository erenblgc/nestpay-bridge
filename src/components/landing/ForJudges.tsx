"use client";

import React from "react";
import { Briefcase, Cpu, Layers } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function ForJudges() {
  const { t } = useLanguage();
  const j = t.judges;

  const cards = [
    {
      icon: Briefcase,
      title: j.bizTitle,
      body: j.bizBody,
    },
    {
      icon: Cpu,
      title: j.techTitle,
      body: j.techBody,
    },
    {
      icon: Layers,
      title: j.teamTitle,
      body: j.teamBody,
    },
  ];

  return (
    <section className="mx-auto max-w-[1440px] px-4 pt-14 sm:px-8 sm:pt-18 lg:px-10">
      <div className="arch-card overflow-hidden rounded-[22px]">
        {/* Architectural dark-green header band */}
        <div className="arch-dark-panel border-b border-[#B8913E]/35 px-6 py-6 text-[#F6F4EE] sm:px-8 sm:py-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-mono-num text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3D999]">
                {j.eyebrow}
              </span>
              <h2 className="mt-1.5 font-heading text-2xl font-extrabold text-white sm:text-3xl">
                {j.title}
              </h2>
              <p className="mt-1 text-sm text-[#F6F4EE]/75">{j.subtitle}</p>
            </div>

            <div className="hidden h-14 w-14 overflow-hidden rounded-xl border border-[#B8913E]/50 bg-[#0E2A1E] shadow-md sm:block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/nestpay-logo.jpg"
                alt="NestPay Crest"
                className="h-full w-full scale-115 object-cover"
              />
            </div>
          </div>
        </div>

        {/* 3 Clean Architectural Columns */}
        <div className="grid grid-cols-1 divide-y divide-[#E2DFD5] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="p-6 sm:p-7">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#B8913E]/35 bg-[#0F2F21] text-[#F3D999]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-base font-bold text-[#111C17]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#55635C]">
                  {card.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
