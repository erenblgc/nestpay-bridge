"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  Copy,
  Droplets,
  ExternalLink,
  Fingerprint,
  LogOut,
  Wallet,
} from "lucide-react";
import { useWallet } from "@/hooks/useWallet";
import { useLanguage } from "@/lib/i18n";
import {
  getExplorerAccountUrl,
  shortenAddress,
} from "@/lib/stellar-config";

export function WalletButton() {
  const {
    address,
    providerType,
    isConnected,
    isConnecting,
    isFunding,
    balanceXlm,
    error,
    connectCavos,
    connectFreighter,
    disconnect,
    fundTestnet,
  } = useWallet();
  const { t } = useLanguage();

  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [fundNotice, setFundNotice] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleCopy = async () => {
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore
    }
  };

  const handleFund = async () => {
    setFundNotice(null);
    const res = await fundTestnet();
    setFundNotice(res.message);
    setTimeout(() => setFundNotice(null), 4000);
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 rounded-lg bg-[#0F2F21] px-3.5 py-2 text-xs font-semibold text-[#F6F4EE] transition-colors hover:bg-[#1D4D37] cursor-pointer sm:text-sm"
      >
        {isConnected && address ? (
          <>
            <span className="h-2 w-2 rounded-full bg-[#B8913E]" />
            <span className="font-mono-num">{shortenAddress(address, 4, 4)}</span>
            <ChevronDown className="h-3.5 w-3.5 opacity-80" />
          </>
        ) : (
          <>
            <Wallet className="h-4 w-4" />
            <span>{isConnecting ? "..." : t.wallet.connect}</span>
          </>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-72 rounded-xl border border-[#E2DFD5] bg-white p-3 shadow-lg z-50">
          {!isConnected ? (
            <div className="space-y-2">
              <p className="px-1 text-xs text-[#55635C]">
                {t.wallet.notConnectedHint}
              </p>

              <button
                type="button"
                disabled={isConnecting}
                onClick={async () => {
                  await connectCavos();
                  setOpen(false);
                }}
                className="flex w-full items-start gap-3 rounded-lg border border-[#0F2F21]/20 bg-[#0F2F21] p-3 text-left text-[#F6F4EE] transition-colors hover:bg-[#1D4D37] cursor-pointer disabled:opacity-60"
              >
                <Fingerprint className="mt-0.5 h-5 w-5 shrink-0 text-[#B8913E]" />
                <div>
                  <div className="text-xs font-bold">{t.wallet.cavosPasskey}</div>
                  <div className="mt-0.5 text-[11px] text-[#F6F4EE]/75">
                    {t.wallet.cavosDesc}
                  </div>
                </div>
              </button>

              <button
                type="button"
                disabled={isConnecting}
                onClick={async () => {
                  await connectFreighter();
                  setOpen(false);
                }}
                className="flex w-full items-start gap-3 rounded-lg border border-[#E2DFD5] bg-[#F6F4EE] p-3 text-left text-[#111C17] transition-colors hover:border-[#0F2F21] cursor-pointer disabled:opacity-60"
              >
                <Wallet className="mt-0.5 h-5 w-5 shrink-0 text-[#0F2F21]" />
                <div>
                  <div className="text-xs font-bold">{t.wallet.freighter}</div>
                  <div className="mt-0.5 text-[11px] text-[#55635C]">
                    {t.wallet.freighterDesc}
                  </div>
                </div>
              </button>

              {error && (
                <p className="rounded-lg bg-[#B4433B]/10 p-2 text-xs text-[#B4433B]">
                  {error}
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="rounded-lg border border-[#E2DFD5] bg-[#F6F4EE] p-3">
                <div className="flex items-center justify-between text-[11px] text-[#55635C]">
                  <span>
                    {t.wallet.connectedVia}:{" "}
                    <strong className="text-[#0F2F21]">
                      {providerType === "cavos-passkey"
                        ? "Cavos Passkey"
                        : "Freighter"}
                    </strong>
                  </span>
                  <a
                    href={getExplorerAccountUrl(address!)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 text-[#0F2F21] hover:underline"
                  >
                    Expert <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <span className="font-mono-num text-xs font-semibold text-[#111C17]">
                    {shortenAddress(address!, 8, 6)}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 rounded-md border border-[#E2DFD5] bg-white px-2 py-1 text-[11px] font-medium text-[#111C17] hover:border-[#0F2F21] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-[#1D4D37]" />
                        {t.wallet.copied}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        {t.wallet.copyAddress}
                      </>
                    )}
                  </button>
                </div>
                <div className="mt-2.5 flex items-baseline justify-between border-t border-[#E2DFD5] pt-2">
                  <span className="text-xs text-[#55635C]">{t.wallet.balance}</span>
                  <span className="font-mono-num text-sm font-bold text-[#0F2F21]">
                    {balanceXlm ?? "0.00"} XLM
                  </span>
                </div>
              </div>

              <button
                type="button"
                disabled={isFunding}
                onClick={handleFund}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#B8913E]/40 bg-[#B8913E]/12 px-3 py-2 text-xs font-semibold text-[#7A5C18] transition-colors hover:bg-[#B8913E]/20 cursor-pointer disabled:opacity-60"
              >
                <Droplets className="h-3.5 w-3.5" />
                {isFunding ? t.wallet.funding : t.wallet.fundFriendbot}
              </button>

              {fundNotice && (
                <p className="rounded-lg bg-[#0F2F21]/8 p-2 text-[11px] text-[#0F2F21]">
                  {fundNotice}
                </p>
              )}

              <button
                type="button"
                onClick={() => {
                  disconnect();
                  setOpen(false);
                }}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#E2DFD5] px-3 py-2 text-xs font-semibold text-[#B4433B] transition-colors hover:bg-[#B4433B]/8 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                {t.wallet.disconnect}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
