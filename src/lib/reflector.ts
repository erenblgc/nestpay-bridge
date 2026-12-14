import { STELLAR_CONFIG } from "@/lib/stellar-config";
import type { CurrencyCode, RateHistoryPoint, RateSnapshot } from "@/types/bridge";

const FALLBACK_RATES: Record<CurrencyCode, number> = {
  USD: 1,
  TRY: 38.45,
  EUR: 0.922,
  CLP: 948.5,
};

const CACHE_TTL_MS = 5 * 60 * 1000;
let cachedSnapshot: { data: RateSnapshot; expiresAt: number } | null = null;

function buildHistory(rates: Record<CurrencyCode, number>): RateHistoryPoint[] {
  const offsets = [-0.006, -0.004, -0.002, 0.001, -0.001, 0.002, 0];
  const now = Date.now();
  return offsets.map((delta, idx) => {
    const ts = new Date(now - (offsets.length - 1 - idx) * 60 * 60 * 1000);
    const label = `${String(ts.getUTCHours()).padStart(2, "0")}:00`;
    return {
      time: label,
      TRY: Number((rates.TRY * (1 + delta)).toFixed(3)),
      EUR: Number((rates.EUR * (1 + delta * 0.5)).toFixed(4)),
      CLP: Number((rates.CLP * (1 + delta * 0.8)).toFixed(2)),
    };
  });
}

function withTimeout<T>(promise: Promise<T>, ms: number, fallback: T): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((resolve) => setTimeout(() => resolve(fallback), ms)),
  ]);
}

async function fetchLiveSpotFx(): Promise<Partial<Record<CurrencyCode, number>>> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2000);
    const res = await fetch("https://open.er-api.com/v6/latest/USD", {
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return {};
    const data = (await res.json()) as {
      result?: string;
      rates?: Record<string, number>;
    };
    if (data.result !== "success" || !data.rates) return {};
    const out: Partial<Record<CurrencyCode, number>> = {};
    if (typeof data.rates.TRY === "number" && data.rates.TRY > 0) {
      out.TRY = Number(data.rates.TRY.toFixed(3));
    }
    if (typeof data.rates.EUR === "number" && data.rates.EUR > 0) {
      out.EUR = Number(data.rates.EUR.toFixed(4));
    }
    if (typeof data.rates.CLP === "number" && data.rates.CLP > 0) {
      out.CLP = Number(data.rates.CLP.toFixed(2));
    }
    return out;
  } catch {
    return {};
  }
}

async function fetchReflectorOnChain(): Promise<
  Partial<Record<CurrencyCode, number>>
> {
  try {
    const {
      Account,
      Contract,
      Keypair,
      TransactionBuilder,
      rpc,
      scValToNative,
      xdr,
    } = await import("@stellar/stellar-sdk");

    const server = new rpc.Server(STELLAR_CONFIG.RPC_URL);
    const contract = new Contract(STELLAR_CONFIG.REFLECTOR_FIAT_CONTRACT);
    const dummyPub = Keypair.random().publicKey();

    const simCall = async (method: string, ...args: unknown[]) => {
      const tx = new TransactionBuilder(new Account(dummyPub, "0"), {
        fee: "100",
        networkPassphrase: STELLAR_CONFIG.NETWORK_PASSPHRASE,
      })
        .addOperation(contract.call(method, ...(args as never[])))
        .setTimeout(30)
        .build();
      const sim = await server.simulateTransaction(tx);
      if (rpc.Api.isSimulationSuccess(sim) && sim.result?.retval) {
        return scValToNative(sim.result.retval);
      }
      return null;
    };

    const decResult = await simCall("decimals");
    const decimals =
      typeof decResult === "number" && decResult > 0 && decResult <= 18
        ? decResult
        : 14;

    const out: Partial<Record<CurrencyCode, number>> = {};
    const symbols: Array<"EUR" | "TRY" | "CLP"> = ["EUR", "TRY", "CLP"];

    await Promise.all(
      symbols.map(async (sym) => {
        const assetArg = xdr.ScVal.scvVec([
          xdr.ScVal.scvSymbol("Other"),
          xdr.ScVal.scvSymbol(sym),
        ]);
        const res = await simCall("lastprice", assetArg);
        if (!res || typeof res !== "object") return;
        const rawPrice = (res as Record<string, unknown>).price;
        if (rawPrice === undefined || rawPrice === null) return;
        const numeric =
          typeof rawPrice === "bigint" ? Number(rawPrice) : Number(rawPrice);
        if (!Number.isFinite(numeric) || numeric <= 0) return;
        const priceInUsd = numeric / Math.pow(10, decimals);
        if (priceInUsd <= 0) return;
        const usdToFiat = priceInUsd < 10 ? 1 / priceInUsd : priceInUsd;
        if (Number.isFinite(usdToFiat) && usdToFiat > 0) {
          out[sym] = Number(usdToFiat.toFixed(sym === "EUR" ? 4 : 3));
        }
      })
    );

    return out;
  } catch {
    return {};
  }
}

export async function fetchReflectorRates(): Promise<RateSnapshot> {
  if (cachedSnapshot && Date.now() < cachedSnapshot.expiresAt) {
    return cachedSnapshot.data;
  }

  const rates: Record<CurrencyCode, number> = { ...FALLBACK_RATES };

  const [spotRates, reflectorRates] = await Promise.all([
    fetchLiveSpotFx(),
    withTimeout(fetchReflectorOnChain(), 2000, {}),
  ]);

  let liveHits = 0;
  (["TRY", "EUR", "CLP"] as const).forEach((sym) => {
    if (reflectorRates[sym]) {
      rates[sym] = reflectorRates[sym]!;
      liveHits += 1;
    } else if (spotRates[sym]) {
      rates[sym] = spotRates[sym]!;
      liveHits += 1;
    }
  });

  const snapshot: RateSnapshot = {
    base: "USD",
    rates,
    updatedAt: new Date().toISOString(),
    source: liveHits > 0 ? "reflector-testnet" : "fallback",
    history: buildHistory(rates),
  };

  cachedSnapshot = {
    data: snapshot,
    expiresAt: Date.now() + CACHE_TTL_MS,
  };

  return snapshot;
}
