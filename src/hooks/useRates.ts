"use client";

import { useCallback, useEffect, useState } from "react";
import type { CurrencyCode, RateSnapshot } from "@/types/bridge";

const INITIAL_SNAPSHOT: RateSnapshot = {
  base: "USD",
  rates: {
    USD: 1,
    TRY: 35.18,
    EUR: 0.924,
    CLP: 972.4,
  },
  updatedAt: new Date().toISOString(),
  source: "fallback",
  history: [
    { time: "06:00", TRY: 34.91, EUR: 0.921, CLP: 965.2 },
    { time: "07:00", TRY: 35.02, EUR: 0.922, CLP: 967.8 },
    { time: "08:00", TRY: 35.08, EUR: 0.923, CLP: 969.1 },
    { time: "09:00", TRY: 35.21, EUR: 0.925, CLP: 973.4 },
    { time: "10:00", TRY: 35.11, EUR: 0.923, CLP: 970.5 },
    { time: "11:00", TRY: 35.25, EUR: 0.925, CLP: 974.1 },
    { time: "12:00", TRY: 35.18, EUR: 0.924, CLP: 972.4 },
  ],
};

export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  USD: "$",
  TRY: "₺",
  EUR: "€",
  CLP: "CLP$",
};

export function useRates() {
  const [snapshot, setSnapshot] = useState<RateSnapshot>(INITIAL_SNAPSHOT);
  const [loading, setLoading] = useState<boolean>(true);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/rates");
      if (res.ok) {
        const data = (await res.json()) as RateSnapshot;
        setSnapshot(data);
      }
    } catch {
      // keep fallback snapshot
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const convertFromUsdc = useCallback(
    (amountUsdc: number, currency: CurrencyCode): number => {
      const rate = snapshot.rates[currency] ?? 1;
      return amountUsdc * rate;
    },
    [snapshot.rates]
  );

  const formatConverted = useCallback(
    (amountUsdc: number, currency: CurrencyCode): string => {
      const value = convertFromUsdc(amountUsdc, currency);
      const symbol = CURRENCY_SYMBOLS[currency];
      const digits = currency === "CLP" ? 0 : 2;
      return `${symbol}${value.toLocaleString("en-US", {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      })}`;
    },
    [convertFromUsdc]
  );

  return {
    snapshot,
    rates: snapshot.rates,
    history: snapshot.history,
    source: snapshot.source,
    updatedAt: snapshot.updatedAt,
    loading,
    refresh,
    convertFromUsdc,
    formatConverted,
  };
}
