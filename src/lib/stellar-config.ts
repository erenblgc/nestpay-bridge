export const STELLAR_CONFIG = {
  NETWORK: process.env.NEXT_PUBLIC_STELLAR_NETWORK || "testnet",
  RPC_URL:
    process.env.NEXT_PUBLIC_STELLAR_RPC_URL ||
    "https://soroban-testnet.stellar.org",
  HORIZON_URL:
    process.env.NEXT_PUBLIC_HORIZON_URL ||
    "https://horizon-testnet.stellar.org",
  NETWORK_PASSPHRASE: "Test SDF Network ; September 2015",
  REFLECTOR_FIAT_CONTRACT:
    process.env.NEXT_PUBLIC_REFLECTOR_FIAT_CONTRACT ||
    "CCSSOHTBL3LEWUCBBEB5NJFC2OKFRC74OWEIJIZLRJBGAAU4VMU5NV4W",
  TRUSTLESS_API_URL:
    process.env.NEXT_PUBLIC_TRUSTLESS_API_URL ||
    "https://dev.api.trustlesswork.com",
  TRUSTLESS_API_KEY: process.env.NEXT_PUBLIC_TRUSTLESS_API_KEY || "",
  CAVOS_APP_ID: process.env.NEXT_PUBLIC_CAVOS_APP_ID || "",
  STELLAR_EXPERT_BASE:
    process.env.NEXT_PUBLIC_STELLAR_EXPERT_BASE ||
    "https://stellar.expert/explorer/testnet",
  TESTNET_USDC_ISSUER:
    "GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5",
} as const;

export function getExplorerTxUrl(hash: string): string {
  return `${STELLAR_CONFIG.STELLAR_EXPERT_BASE}/tx/${hash}`;
}

export function getExplorerContractUrl(contractId: string): string {
  return `${STELLAR_CONFIG.STELLAR_EXPERT_BASE}/contract/${contractId}`;
}

export function getExplorerAccountUrl(publicKey: string): string {
  return `${STELLAR_CONFIG.STELLAR_EXPERT_BASE}/account/${publicKey}`;
}

export function shortenAddress(addr: string, start = 5, end = 4): string {
  if (!addr || addr.length <= start + end + 3) return addr;
  return `${addr.slice(0, start)}...${addr.slice(-end)}`;
}

export async function fundWithFriendbot(
  publicKey: string
): Promise<{ ok: boolean; message: string }> {
  try {
    const res = await fetch(
      `https://friendbot.stellar.org?addr=${encodeURIComponent(publicKey)}`
    );
    if (res.ok) {
      return { ok: true, message: "Funded with 10,000 Testnet XLM." };
    }
    const text = await res.text();
    if (text.includes("createAccountAlreadyExist")) {
      return {
        ok: true,
        message: "Account already exists and is active on Stellar Testnet.",
      };
    }
    return { ok: false, message: `Friendbot responded with ${res.status}.` };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Unable to reach Stellar Friendbot.",
    };
  }
}
