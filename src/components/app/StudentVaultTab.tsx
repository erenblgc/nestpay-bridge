"use client";

import React, { useState } from "react";
import {
  ArrowDownToLine,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileUp,
  Lock,
  Send,
} from "lucide-react";
import type { AllowanceVault, CurrencyCode } from "@/types/bridge";
import { useLanguage } from "@/lib/i18n";
import { getExplorerTxUrl } from "@/lib/stellar-config";

interface StudentVaultTabProps {
  vaults: AllowanceVault[];
  currency: CurrencyCode;
  rates: Record<CurrencyCode, number>;
  onCurrencyChange: (c: CurrencyCode) => void;
  formatConverted: (amountUsdc: number, currency: CurrencyCode) => string;
  oracleSource: "reflector-testnet" | "fallback";
  isBusy: boolean;
  onClaimRoutine: (contractId: string, milestoneIndex: number) => Promise<void>;
  onSubmitEvidence: (
    contractId: string,
    milestoneIndex: number,
    note: string
  ) => Promise<void>;
}

const CURRENCIES: CurrencyCode[] = ["TRY", "EUR", "CLP", "USD"];

export function StudentVaultTab({
  vaults,
  currency,
  rates,
  onCurrencyChange,
  formatConverted,
  oracleSource,
  isBusy,
  onClaimRoutine,
  onSubmitEvidence,
}: StudentVaultTabProps) {
  const { t } = useLanguage();
  const vText = t.app.vault;

  const [evidenceInputs, setEvidenceInputs] = useState<Record<string, string>>(
    {}
  );
  const [busyKey, setBusyKey] = useState<string | null>(null);

  const totalLocked = vaults.reduce(
    (sum, v) => sum + Math.max(0, v.totalUsdc - v.releasedUsdc),
    0
  );
  const totalReleased = vaults.reduce((sum, v) => sum + v.releasedUsdc, 0);
  const claimableNow = vaults.reduce(
    (sum, v) =>
      sum +
      v.milestones
        .filter((m) => m.kind === "routine" && m.status === "locked")
        .reduce((s, m) => s + m.amountUsdc, 0),
    0
  );

  return (
    <div className="space-y-6">
      {/* Dark Doctor Doom Green Summary Card */}
      <div className="arch-dark-panel rounded-2xl border border-[#0A2218] p-6 text-[#F6F4EE] shadow-[0_16px_40px_rgba(10,34,24,0.22)]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F6F4EE]/12 pb-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B8913E]/45 bg-[#B8913E]/18 px-2.5 py-0.5 text-[11px] font-semibold text-[#F3D999]">
              Reflector SEP-40 ·{" "}
              {oracleSource === "reflector-testnet" ? "Live FX" : "Reference"}
            </span>
            <span className="font-mono-num text-xs font-semibold text-[#F6F4EE]/90">
              1 USDC ={" "}
              <strong className="text-[#F3D999]">
                {currency === "USD"
                  ? "$1.00"
                  : formatConverted(1, currency)}
              </strong>{" "}
              <span className="text-[#F6F4EE]/55">
                (TRY {rates.TRY.toFixed(2)} · EUR {rates.EUR.toFixed(3)} · CLP{" "}
                {Math.round(rates.CLP)})
              </span>
            </span>
          </div>

          <div className="flex items-center gap-1 rounded-lg border border-[#F6F4EE]/15 bg-[#0A2218] p-1">
            {CURRENCIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => onCurrencyChange(c)}
                className={`rounded-md px-2.5 py-1 font-mono-num text-xs font-semibold transition-colors cursor-pointer ${
                  currency === c
                    ? "bg-[#F6F4EE] text-[#0F2F21]"
                    : "text-[#F6F4EE]/70 hover:text-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div>
            <div className="text-xs text-[#F6F4EE]/70">{vText.lockedTotal}</div>
            <div className="mt-1 font-mono-num text-2xl font-bold text-white">
              {totalLocked.toFixed(2)} USDC
            </div>
            <div className="mt-0.5 font-mono-num text-xs text-[#F3D999]">
              ≈ {formatConverted(totalLocked, currency)}
            </div>
          </div>

          <div>
            <div className="text-xs text-[#F6F4EE]/70">{vText.claimableNow}</div>
            <div className="mt-1 font-mono-num text-2xl font-bold text-[#F3D999]">
              {claimableNow.toFixed(2)} USDC
            </div>
            <div className="mt-0.5 font-mono-num text-xs text-[#F6F4EE]/75">
              ≈ {formatConverted(claimableNow, currency)}
            </div>
          </div>

          <div>
            <div className="text-xs text-[#F6F4EE]/70">{vText.releasedTotal}</div>
            <div className="mt-1 font-mono-num text-2xl font-bold text-white">
              {totalReleased.toFixed(2)} USDC
            </div>
            <div className="mt-0.5 font-mono-num text-xs text-[#F6F4EE]/75">
              ≈ {formatConverted(totalReleased, currency)}
            </div>
          </div>
        </div>
      </div>

      {/* Tranches List */}
      {vaults.length === 0 ? (
        <div className="rounded-2xl border border-[#E2DFD5] bg-white p-8 text-center text-sm text-[#55635C]">
          {vText.noVaults}
        </div>
      ) : (
        <div className="space-y-5">
          {vaults.map((vault) => (
            <div
              key={vault.contractId}
              className="rounded-2xl border border-[#E2DFD5] bg-white p-5"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#E2DFD5] pb-3">
                <div>
                  <h3 className="font-heading text-base font-bold text-[#111C17]">
                    {vault.title}
                  </h3>
                  <p className="text-xs text-[#55635C]">{vText.tranchesTitle}</p>
                </div>
                <span className="font-mono-num text-xs font-semibold text-[#0F2F21]">
                  {vault.releasedUsdc.toFixed(2)} / {vault.totalUsdc.toFixed(2)} USDC
                </span>
              </div>

              <div className="space-y-3">
                {vault.milestones.map((m) => {
                  const key = `${vault.contractId}-${m.index}`;
                  const working = busyKey === key;
                  const noteValue = evidenceInputs[key] ?? "";

                  return (
                    <div
                      key={m.index}
                      className="rounded-xl border border-[#E2DFD5] bg-[#F6F4EE]/60 p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono-num text-xs font-bold text-[#55635C]">
                              0{m.index + 1}
                            </span>
                            <span className="text-sm font-bold text-[#111C17]">
                              {m.title}
                            </span>
                            <span className="rounded-md border border-[#E2DFD5] bg-white px-2 py-0.5 text-[10px] font-semibold uppercase text-[#55635C]">
                              {m.kind === "proof"
                                ? t.app.parent.kindProof
                                : t.app.parent.kindRoutine}
                            </span>
                          </div>
                          <div className="mt-1 font-mono-num text-xs text-[#55635C]">
                            Due {m.dueDate} · ≈ {formatConverted(m.amountUsdc, currency)}
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="font-mono-num text-base font-bold text-[#0F2F21]">
                            {m.amountUsdc.toFixed(2)} USDC
                          </div>
                          {m.status === "released" && (
                            <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#1D4D37]">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              {vText.claimedOn}
                            </span>
                          )}
                          {m.status === "pending_approval" && (
                            <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#7A5C18]">
                              <Clock className="h-3.5 w-3.5" />
                              {vText.waitingParent}
                            </span>
                          )}
                          {m.status === "locked" && (
                            <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#55635C]">
                              <Lock className="h-3.5 w-3.5" />
                              {t.app.parent.statusLocked}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2DFD5]/80 pt-3">
                        {m.status === "locked" && m.kind === "routine" && (
                          <button
                            type="button"
                            disabled={isBusy || working}
                            onClick={async () => {
                              setBusyKey(key);
                              await onClaimRoutine(vault.contractId, m.index);
                              setBusyKey(null);
                            }}
                            className="inline-flex items-center gap-2 rounded-lg bg-[#0F2F21] px-4 py-2 text-xs font-semibold text-[#F6F4EE] transition-colors hover:bg-[#1D4D37] cursor-pointer disabled:opacity-60"
                          >
                            <ArrowDownToLine className="h-3.5 w-3.5 text-[#B8913E]" />
                            {working ? vText.claiming : vText.claimRoutine}
                          </button>
                        )}

                        {m.status === "locked" && m.kind === "proof" && (
                          <div className="flex w-full flex-col gap-2 sm:flex-row">
                            <div className="relative flex-1">
                              <FileUp className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#55635C]" />
                              <input
                                type="text"
                                value={noteValue}
                                onChange={(e) =>
                                  setEvidenceInputs((prev) => ({
                                    ...prev,
                                    [key]: e.target.value,
                                  }))
                                }
                                placeholder={vText.proofPlaceholder}
                                className="w-full rounded-lg border border-[#E2DFD5] bg-white py-2 pl-9 pr-3 text-xs text-[#111C17] outline-none focus:border-[#0F2F21]"
                              />
                            </div>
                            <button
                              type="button"
                              disabled={isBusy || working || !noteValue.trim()}
                              onClick={async () => {
                                setBusyKey(key);
                                await onSubmitEvidence(
                                  vault.contractId,
                                  m.index,
                                  noteValue.trim()
                                );
                                setEvidenceInputs((prev) => ({
                                  ...prev,
                                  [key]: "",
                                }));
                                setBusyKey(null);
                              }}
                              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0F2F21] px-4 py-2 text-xs font-semibold text-[#F6F4EE] transition-colors hover:bg-[#1D4D37] cursor-pointer disabled:opacity-50"
                            >
                              <Send className="h-3.5 w-3.5 text-[#B8913E]" />
                              {vText.sendProofBtn}
                            </button>
                          </div>
                        )}

                        {m.status === "pending_approval" && m.evidenceNote && (
                          <p className="text-xs text-[#55635C]">
                            <strong className="text-[#111C17]">Proof:</strong>{" "}
                            {m.evidenceNote}
                          </p>
                        )}

                        {m.txHash && (
                          <a
                            href={getExplorerTxUrl(m.txHash)}
                            target="_blank"
                            rel="noreferrer"
                            className="ml-auto inline-flex items-center gap-1 rounded-md border border-[#E2DFD5] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F2F21] hover:border-[#0F2F21]"
                          >
                            Stellar Expert <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
