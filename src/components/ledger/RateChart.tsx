"use client";

import React, { useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { RateHistoryPoint } from "@/types/bridge";
import { useLanguage } from "@/lib/i18n";

interface RateChartProps {
  history: RateHistoryPoint[];
  source: "reflector-testnet" | "fallback";
  updatedAt: string;
}

type PairKey = "TRY" | "EUR" | "CLP";

const PAIRS: Array<{ key: PairKey; label: string; symbol: string }> = [
  { key: "TRY", label: "USD / TRY", symbol: "₺" },
  { key: "EUR", label: "USD / EUR", symbol: "€" },
  { key: "CLP", label: "USD / CLP", symbol: "CLP$" },
];

export function RateChart({ history, source, updatedAt }: RateChartProps) {
  const { t } = useLanguage();
  const [pair, setPair] = useState<PairKey>("TRY");

  const latestPoint = history[history.length - 1];
  const latest = latestPoint?.[pair];

  return (
    <div className="arch-card rounded-2xl p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-heading text-lg font-bold text-[#111C17]">
            {t.ledger.chartTitle}
          </h2>
          <p className="mt-0.5 text-xs text-[#55635C]">
            {t.ledger.chartSubtitle}
          </p>
        </div>

        <span className="rounded-full border border-[#0F2F21]/15 bg-[#0F2F21]/6 px-2.5 py-1 font-mono-num text-[11px] font-semibold text-[#0F2F21]">
          {source === "reflector-testnet" ? "Live FX" : "Cached Reference"} ·{" "}
          {new Date(updatedAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>

      {/* Live Current Unit Rate Selector Cards */}
      <div className="mb-5 grid grid-cols-3 gap-2.5">
        {PAIRS.map((p) => {
          const val = latestPoint?.[p.key];
          const active = pair === p.key;
          return (
            <button
              key={p.key}
              type="button"
              onClick={() => setPair(p.key)}
              className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                active
                  ? "border-[#0F2F21] bg-[#0F2F21] text-[#F6F4EE]"
                  : "border-[#E2DFD5] bg-[#F6F4EE]/70 text-[#111C17] hover:border-[#0F2F21]/50"
              }`}
            >
              <div
                className={`font-mono-num text-[10.5px] font-semibold ${
                  active ? "text-[#F3D999]" : "text-[#55635C]"
                }`}
              >
                1 USDC → {p.key}
              </div>
              <div className="mt-1 font-mono-num text-sm font-extrabold sm:text-base">
                {val !== undefined
                  ? `${p.symbol}${val.toLocaleString("en-US", {
                      maximumFractionDigits: p.key === "EUR" ? 4 : 2,
                    })}`
                  : "—"}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mb-2 flex items-baseline gap-2">
        <span className="font-mono-num text-xl font-extrabold text-[#0F2F21]">
          {latest !== undefined ? latest.toLocaleString("en-US") : "—"}
        </span>
        <span className="font-mono-num text-xs font-semibold text-[#55635C]">
          {pair} / 1 USDC
        </span>
      </div>

      <div className="h-60 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={history}
            margin={{ top: 10, right: 12, left: -12, bottom: 0 }}
          >
            <CartesianGrid stroke="#E2DFD5" strokeDasharray="3 3" />
            <XAxis
              dataKey="time"
              tick={{ fill: "#55635C", fontSize: 11 }}
              axisLine={{ stroke: "#E2DFD5" }}
              tickLine={false}
            />
            <YAxis
              domain={["auto", "auto"]}
              tick={{ fill: "#55635C", fontSize: 11 }}
              axisLine={{ stroke: "#E2DFD5" }}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#FFFFFF",
                borderColor: "#E2DFD5",
                borderRadius: "10px",
                fontSize: "12px",
              }}
            />
            <Line
              type="monotone"
              dataKey={pair}
              stroke="#0F2F21"
              strokeWidth={2.5}
              dot={{ r: 4, fill: "#B8913E", stroke: "#0F2F21", strokeWidth: 1.5 }}
              activeDot={{ r: 6, fill: "#0F2F21", stroke: "#B8913E", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
