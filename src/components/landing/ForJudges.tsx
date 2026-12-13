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
    <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-20">
      <div className="rounded-2xl border border-[#E2DFD5] bg-white p-6 sm:p-8">
        <div className="mb-7 border-b border-[#E2DFD5] pb-5">
          <span className="font-mono-num text-xs font-bold uppercase tracking-widest text-[#B8913E]">
            {j.eyebrow}
          </span>
          <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#111C17] sm:text-3xl">
            {j.title}
          </h2>
          <p className="mt-1.5 text-sm text-[#55635C]">{j.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-xl border border-[#E2DFD5] bg-[#F6F4EE]/60 p-5"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F2F21] text-[#F3D999]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-base font-bold text-[#111C17]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#55635C]">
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
