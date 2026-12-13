import {
  Account,
  Contract,
  Keypair,
  TransactionBuilder,
  rpc,
  scValToNative,
  xdr,
} from "@stellar/stellar-sdk";
import { STELLAR_CONFIG } from "@/lib/stellar-config";
import type { CurrencyCode, RateHistoryPoint, RateSnapshot } from "@/types/bridge";

const FALLBACK_RATES: Record<CurrencyCode, number> = {
  USD: 1,
  TRY: 35.18,
  EUR: 0.924,
  CLP: 972.4,
};

function buildHistory(rates: Record<CurrencyCode, number>): RateHistoryPoint[] {
  const offsets = [-0.008, -0.005, -0.003, 0.001, -0.002, 0.002, 0];
  const now = Date.now();
  return offsets.map((delta, idx) => {
    const ts = new Date(now - (offsets.length - 1 - idx) * 60 * 60 * 1000);
    const label = `${String(ts.getUTCHours()).padStart(2, "0")}:00`;
    return {
      time: label,
      TRY: Number((rates.TRY * (1 + delta)).toFixed(3)),
      EUR: Number((rates.EUR * (1 + delta * 0.6)).toFixed(4)),
      CLP: Number((rates.CLP * (1 + delta * 0.9)).toFixed(2)),
    };
  });
}

async function simulateContractCall(
  server: rpc.Server,
  contract: Contract,
  sourceAccount: Account,
  method: string,
  ...args: xdr.ScVal[]
): Promise<unknown | null> {
  try {
    const tx = new TransactionBuilder(sourceAccount, {
      fee: "100",
      networkPassphrase: STELLAR_CONFIG.NETWORK_PASSPHRASE,
    })
      .addOperation(contract.call(method, ...args))
      .setTimeout(30)
      .build();

    const sim = await server.simulateTransaction(tx);
    if (rpc.Api.isSimulationSuccess(sim) && sim.result?.retval) {
      return scValToNative(sim.result.retval);
    }
    return null;
  } catch {
    return null;
  }
}

function extractPriceNumber(nativeVal: unknown, decimals: number): number | null {
  if (!nativeVal || typeof nativeVal !== "object") return null;
  const record = nativeVal as Record<string, unknown>;
  const rawPrice = record.price;
  if (rawPrice === undefined || rawPrice === null) return null;
  const numeric =
    typeof rawPrice === "bigint" ? Number(rawPrice) : Number(rawPrice);
  if (!Number.isFinite(numeric) || numeric <= 0) return null;
  const scaled = numeric / Math.pow(10, decimals);
  return scaled > 0 ? scaled : null;
}

export async function fetchReflectorRates(): Promise<RateSnapshot> {
  const rates: Record<CurrencyCode, number> = { ...FALLBACK_RATES };
  let liveHits = 0;

  try {
    const server = new rpc.Server(STELLAR_CONFIG.RPC_URL);
    const contract = new Contract(STELLAR_CONFIG.REFLECTOR_FIAT_CONTRACT);
    const dummyPub = Keypair.random().publicKey();
    const dummyAccount = new Account(dummyPub, "0");

    const decResult = await simulateContractCall(
      server,
      contract,
      dummyAccount,
      "decimals"
    );
    const decimals =
      typeof decResult === "number" && decResult > 0 && decResult <= 18
        ? decResult
        : 14;

    const symbols: Array<"EUR" | "TRY" | "CLP"> = ["EUR", "TRY", "CLP"];

    await Promise.all(
      symbols.map(async (sym) => {
        const assetArg = xdr.ScVal.scvVec([
          xdr.ScVal.scvSymbol("Other"),
          xdr.ScVal.scvSymbol(sym),
        ]);
        const res = await simulateContractCall(
          server,
          contract,
          new Account(dummyPub, "0"),
          "lastprice",
          assetArg
        );
        const priceInUsd = extractPriceNumber(res, decimals);
        if (priceInUsd && priceInUsd > 0) {
          // Reflector fiat contract reports 1 unit of fiat in USD (e.g. 1 EUR = 1.08 USD)
          // Convert to 1 USD = X fiat for intuitive student conversion
          const usdToFiat = priceInUsd < 10 ? 1 / priceInUsd : priceInUsd;
          if (Number.isFinite(usdToFiat) && usdToFiat > 0) {
            rates[sym] = Number(usdToFiat.toFixed(sym === "EUR" ? 4 : 3));
            liveHits += 1;
          }
        }
      })
    );
  } catch {
    // Graceful fallback below
  }

  return {
    base: "USD",
    rates,
    updatedAt: new Date().toISOString(),
    source: liveHits > 0 ? "reflector-testnet" : "fallback",
    history: buildHistory(rates),
  };
}
