"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { CurrencyCode, RateSnapshot } from "@/types/bridge";

const INITIAL_SNAPSHOT: RateSnapshot = {
  base: "USD",
  rates: {
    USD: 1,
    TRY: 38.45,
    EUR: 0.922,
    CLP: 948.5,
  },
  updatedAt: new Date().toISOString(),
  source: "fallback",
  history: [
    { time: "06:00", TRY: 38.22, EUR: 0.919, CLP: 943.2 },
    { time: "07:00", TRY: 38.29, EUR: 0.92, CLP: 945.1 },
    { time: "08:00", TRY: 38.37, EUR: 0.921, CLP: 946.4 },
    { time: "09:00", TRY: 38.49, EUR: 0.923, CLP: 949.8 },
    { time: "10:00", TRY: 38.41, EUR: 0.921, CLP: 947.5 },
    { time: "11:00", TRY: 38.52, EUR: 0.923, CLP: 950.2 },
    { time: "12:00", TRY: 38.45, EUR: 0.922, CLP: 948.5 },
  ],
};

export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  USD: "$",
  TRY: "₺",
  EUR: "€",
  CLP: "CLP$",
};

interface RatesContextValue {
  snapshot: RateSnapshot;
  rates: Record<CurrencyCode, number>;
  history: RateSnapshot["history"];
  source: RateSnapshot["source"];
  updatedAt: string;
  loading: boolean;
  refresh: () => Promise<void>;
  convertFromUsdc: (amountUsdc: number, currency: CurrencyCode) => number;
  formatConverted: (amountUsdc: number, currency: CurrencyCode) => string;
}

const RatesContext = createContext<RatesContextValue | null>(null);

export function RatesProvider({ children }: { children: React.ReactNode }) {
  const [snapshot, setSnapshot] = useState<RateSnapshot>(INITIAL_SNAPSHOT);
  const [loading, setLoading] = useState<boolean>(false);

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

  return React.createElement(
    RatesContext.Provider,
    {
      value: {
        snapshot,
        rates: snapshot.rates,
        history: snapshot.history,
        source: snapshot.source,
        updatedAt: snapshot.updatedAt,
        loading,
        refresh,
        convertFromUsdc,
        formatConverted,
      },
    },
    children
  );
}

export function useRates(): RatesContextValue {
  const ctx = useContext(RatesContext);
  if (!ctx) {
    throw new Error("useRates must be used within RatesProvider");
  }
  return ctx;
}
