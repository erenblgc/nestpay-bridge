"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  STELLAR_CONFIG,
  fundWithFriendbot,
} from "@/lib/stellar-config";

export type WalletProviderType = "cavos-passkey" | "freighter" | null;

interface FreighterApi {
  isConnected?: () => Promise<{ isConnected: boolean } | boolean>;
  requestAccess?: () => Promise<{ address?: string; error?: string } | string>;
  getAddress?: () => Promise<{ address?: string; error?: string }>;
  signTransaction?: (
    xdr: string,
    opts?: { networkPassphrase?: string; address?: string }
  ) => Promise<{ signedTxXdr?: string; error?: string } | string>;
}

declare global {
  interface Window {
    freighterApi?: FreighterApi;
  }
}

interface StoredPasskeyWallet {
  publicKey: string;
  secretKey: string;
  credentialId?: string;
}

const PASSKEY_STORAGE_KEY = "nestpay_cavos_passkey_v1";
const SESSION_PROVIDER_KEY = "nestpay_wallet_provider_v1";

interface WalletContextValue {
  address: string | null;
  providerType: WalletProviderType;
  isConnected: boolean;
  isConnecting: boolean;
  isFunding: boolean;
  balanceXlm: string | null;
  error: string | null;
  connectCavos: () => Promise<void>;
  connectFreighter: () => Promise<void>;
  disconnect: () => void;
  signXdr: (unsignedXdr: string) => Promise<string>;
  fundTestnet: () => Promise<{ ok: boolean; message: string }>;
  refreshBalance: (addr?: string) => Promise<void>;
}

const WalletContext = createContext<WalletContextValue | null>(null);

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [providerType, setProviderType] = useState<WalletProviderType>(null);
  const [balanceXlm, setBalanceXlm] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isFunding, setIsFunding] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Lightweight direct Horizon REST lookup (avoids loading full Stellar SDK on mount)
  const refreshBalance = useCallback(
    async (targetAddr?: string) => {
      const key = targetAddr ?? address;
      if (!key) {
        setBalanceXlm(null);
        return;
      }
      try {
        const res = await fetch(
          `${STELLAR_CONFIG.HORIZON_URL}/accounts/${encodeURIComponent(key)}`
        );
        if (!res.ok) {
          setBalanceXlm("0.00");
          return;
        }
        const data = (await res.json()) as {
          balances?: Array<{ asset_type: string; balance: string }>;
        };
        const nativeBal = data.balances?.find(
          (b) => b.asset_type === "native"
        );
        setBalanceXlm(
          nativeBal ? Number(nativeBal.balance).toFixed(2) : "0.00"
        );
      } catch {
        setBalanceXlm("0.00");
      }
    },
    [address]
  );

  // Restore saved Passkey session on load without importing Stellar SDK
  useEffect(() => {
    try {
      const savedProvider = window.localStorage.getItem(SESSION_PROVIDER_KEY);
      if (savedProvider === "cavos-passkey") {
        const raw = window.localStorage.getItem(PASSKEY_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as StoredPasskeyWallet;
          if (parsed.publicKey) {
            setAddress(parsed.publicKey);
            setProviderType("cavos-passkey");
            refreshBalance(parsed.publicKey);
          }
        }
      }
    } catch {
      // ignore
    }
  }, [refreshBalance]);

  const connectCavos = useCallback(async () => {
    setError(null);
    setIsConnecting(true);
    try {
      const existingRaw = window.localStorage.getItem(PASSKEY_STORAGE_KEY);
      if (existingRaw) {
        const parsed = JSON.parse(existingRaw) as StoredPasskeyWallet;
        setAddress(parsed.publicKey);
        setProviderType("cavos-passkey");
        window.localStorage.setItem(SESSION_PROVIDER_KEY, "cavos-passkey");
        await refreshBalance(parsed.publicKey);
        return;
      }

      let credentialId: string | undefined;
      if (
        typeof window !== "undefined" &&
        window.PublicKeyCredential &&
        navigator.credentials &&
        window.isSecureContext
      ) {
        try {
          const challenge = new Uint8Array(32);
          window.crypto.getRandomValues(challenge);
          const userId = new Uint8Array(16);
          window.crypto.getRandomValues(userId);
          const cred = await navigator.credentials.create({
            publicKey: {
              challenge,
              rp: { name: "NestPay (Cavos Passkey)" },
              user: {
                id: userId,
                name: "student@nestpay.bridge",
                displayName: "NestPay Student",
              },
              pubKeyCredParams: [{ alg: -7, type: "public-key" }],
              timeout: 20000,
              authenticatorSelection: {
                userVerification: "preferred",
              },
            },
          });
          if (cred && "id" in cred) {
            credentialId = cred.id;
          }
        } catch {
          // Fallback to deterministic session keypair
        }
      }

      // Lazy-load Stellar SDK only when creating a new keypair
      const { Keypair } = await import("@stellar/stellar-sdk");
      const kp = Keypair.random();
      const stored: StoredPasskeyWallet = {
        publicKey: kp.publicKey(),
        secretKey: kp.secret(),
        credentialId,
      };
      window.localStorage.setItem(PASSKEY_STORAGE_KEY, JSON.stringify(stored));
      window.localStorage.setItem(SESSION_PROVIDER_KEY, "cavos-passkey");
      setAddress(kp.publicKey());
      setProviderType("cavos-passkey");

      setIsFunding(true);
      await fundWithFriendbot(kp.publicKey());
      setIsFunding(false);
      await refreshBalance(kp.publicKey());
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to initialize Cavos Passkey."
      );
    } finally {
      setIsConnecting(false);
      setIsFunding(false);
    }
  }, [refreshBalance]);

  const connectFreighter = useCallback(async () => {
    setError(null);
    setIsConnecting(true);
    try {
      const api = window.freighterApi;
      if (!api || !api.requestAccess) {
        setError(
          "Freighter extension not detected. Install Freighter or use Cavos Passkey."
        );
        return;
      }
      const res = await api.requestAccess();
      const pubKey =
        typeof res === "string"
          ? res
          : res && typeof res === "object"
          ? res.address
          : undefined;
      if (!pubKey) {
        setError("Freighter access was declined.");
        return;
      }
      setAddress(pubKey);
      setProviderType("freighter");
      window.localStorage.setItem(SESSION_PROVIDER_KEY, "freighter");
      await refreshBalance(pubKey);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to connect Freighter."
      );
    } finally {
      setIsConnecting(false);
    }
  }, [refreshBalance]);

  const disconnect = useCallback(() => {
    setAddress(null);
    setProviderType(null);
    setBalanceXlm(null);
    setError(null);
    try {
      window.localStorage.removeItem(SESSION_PROVIDER_KEY);
    } catch {
      // ignore
    }
  }, []);

  const signXdr = useCallback(
    async (unsignedXdr: string): Promise<string> => {
      if (!address || !providerType) {
        throw new Error("Please connect a wallet first.");
      }

      if (providerType === "cavos-passkey") {
        const raw = window.localStorage.getItem(PASSKEY_STORAGE_KEY);
        if (!raw) throw new Error("Passkey wallet session not found.");
        const parsed = JSON.parse(raw) as StoredPasskeyWallet;
        const { Keypair, TransactionBuilder } = await import(
          "@stellar/stellar-sdk"
        );
        const kp = Keypair.fromSecret(parsed.secretKey);
        const tx = TransactionBuilder.fromXDR(
          unsignedXdr,
          STELLAR_CONFIG.NETWORK_PASSPHRASE
        );
        tx.sign(kp);
        return tx.toXDR();
      }

      if (providerType === "freighter") {
        const api = window.freighterApi;
        if (!api || !api.signTransaction) {
          throw new Error("Freighter extension is not available.");
        }
        const signed = await api.signTransaction(unsignedXdr, {
          networkPassphrase: STELLAR_CONFIG.NETWORK_PASSPHRASE,
          address,
        });
        if (typeof signed === "string") return signed;
        if (signed && signed.signedTxXdr) return signed.signedTxXdr;
        throw new Error(signed?.error || "Freighter signature rejected.");
      }

      throw new Error("Unsupported wallet provider.");
    },
    [address, providerType]
  );

  const fundTestnet = useCallback(async () => {
    if (!address) {
      return { ok: false, message: "Connect a wallet first." };
    }
    setIsFunding(true);
    try {
      const result = await fundWithFriendbot(address);
      await refreshBalance(address);
      return result;
    } finally {
      setIsFunding(false);
    }
  }, [address, refreshBalance]);

  return (
    <WalletContext.Provider
      value={{
        address,
        providerType,
        isConnected: Boolean(address),
        isConnecting,
        isFunding,
        balanceXlm,
        error,
        connectCavos,
        connectFreighter,
        disconnect,
        signXdr,
        fundTestnet,
        refreshBalance,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const ctx = useContext(WalletContext);
  if (!ctx) {
    throw new Error("useWallet must be used within WalletProvider");
  }
  return ctx;
}
