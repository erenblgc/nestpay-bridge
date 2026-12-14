"use client";

import React, { useState } from "react";
import { ChevronDown, Folder, FolderOpen, PlayCircle } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const FOLDER_ITEM_INDICES: number[][] = [
  [0, 2], // Allowance & Security (weekly tranches + non-custodial escrow)
  [1, 3], // Wallet & Live FX (Passkey onboarding + Reflector rates)
  [4, 5], // Payments & Audit (1-click debt pay + /ledger audit)
];

export function FaqSection() {
  const { t } = useLanguage();
  const f = t.faq;

  const [activeFolder, setActiveFolder] = useState<number>(0);
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);

  const visibleIndices = FOLDER_ITEM_INDICES[activeFolder] ?? [0, 1];

  const handleFolderSelect = (folderIdx: number) => {
    setActiveFolder(folderIdx);
    const firstItem = FOLDER_ITEM_INDICES[folderIdx]?.[0] ?? null;
    setOpenQuestion(firstItem);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-14">
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Compact Folder-Based FAQ */}
        <div className="rounded-2xl border border-[#E2DFD5] bg-white p-5 sm:p-6 lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-[#E2DFD5] pb-3.5">
            <div>
              <span className="font-mono-num text-[11px] font-bold uppercase tracking-widest text-[#B8913E]">
                {f.eyebrow}
              </span>
              <h2 className="mt-0.5 font-heading text-xl font-extrabold text-[#111C17]">
                {f.title}
              </h2>
            </div>
            <p className="text-xs text-[#55635C]">{f.subtitle}</p>
          </div>

          {/* 3 Folder Tabs */}
          <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {f.folders.map((folderName, idx) => {
              const isSelected = activeFolder === idx;
              const count = FOLDER_ITEM_INDICES[idx]?.length ?? 0;

              return (
                <button
                  key={folderName}
                  type="button"
                  onClick={() => handleFolderSelect(idx)}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#0F2F21] bg-[#0F2F21] text-[#F6F4EE] shadow-xs"
                      : "border-[#E2DFD5] bg-[#F6F4EE]/75 text-[#111C17] hover:border-[#0F2F21]/50"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    {isSelected ? (
                      <FolderOpen className="h-4 w-4 shrink-0 text-[#F3D999]" />
                    ) : (
                      <Folder className="h-4 w-4 shrink-0 text-[#0F2F21]" />
                    )}
                    <span className="truncate text-xs font-bold">
                      {folderName}
                    </span>
                  </span>
                  <span
                    className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono-num text-[10px] font-bold ${
                      isSelected
                        ? "bg-[#F6F4EE]/15 text-[#F3D999]"
                        : "bg-white text-[#55635C]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Questions inside selected folder */}
          <div className="divide-y divide-[#E2DFD5] rounded-xl border border-[#E2DFD5] bg-[#F6F4EE]/45">
            {visibleIndices.map((itemIdx) => {
              const item = f.items[itemIdx];
              if (!item) return null;
              const isOpen = openQuestion === itemIdx;

              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenQuestion(isOpen ? null : itemIdx)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left cursor-pointer"
                  >
                    <span className="font-heading text-[13px] font-bold text-[#111C17]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#0F2F21] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#E2DFD5]/80 bg-white px-4 py-3 text-xs leading-relaxed text-[#55635C]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Compact Demo Video Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#E2DFD5] bg-white p-5 sm:p-6">
            <h3 className="font-heading text-base font-bold text-[#111C17]">
              {f.demoTitle}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#55635C]">
              {f.demoSubtitle}
            </p>

            <div className="mt-4 flex aspect-video flex-col items-center justify-center rounded-xl border border-[#0A2218] bg-[#0F2F21] p-5 text-center text-[#F6F4EE]">
              <div className="mb-2.5 h-12 w-12 overflow-hidden rounded-xl border border-[#B8913E]/50 bg-[#0A2218] shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/nestpay-logo.jpg"
                  alt="NestPay Demo"
                  className="h-full w-full scale-110 object-cover"
                />
              </div>
              <div className="inline-flex items-center gap-1.5 text-sm font-bold text-white">
                <PlayCircle className="h-4 w-4 text-[#B8913E]" />
                <span>NestPay Testnet Demo</span>
              </div>
              <p className="mt-1 max-w-xs text-[11px] text-[#F6F4EE]/70">
                {f.demoPlaceholder}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
