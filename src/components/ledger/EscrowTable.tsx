"use client";

import React from "react";
import { CheckCircle2, Clock, ExternalLink, Lock } from "lucide-react";
import type { AllowanceVault } from "@/types/bridge";
import { useLanguage } from "@/lib/i18n";
import { getExplorerTxUrl, shortenAddress } from "@/lib/stellar-config";

interface EscrowTableProps {
  vaults: AllowanceVault[];
}

export function EscrowTable({ vaults }: EscrowTableProps) {
  const { t } = useLanguage();
  const l = t.ledger;

  const rows = vaults.flatMap((vault) =>
    vault.milestones.map((m) => ({
      id: `${vault.contractId}-${m.index}`,
      date: m.dueDate,
      vaultTitle: vault.title,
      milestoneTitle: m.title,
      amountUsdc: m.amountUsdc,
      kind: m.kind,
      status: m.status,
      txHash: m.txHash || vault.deployTxHash,
    }))
  );

  return (
    <div className="rounded-2xl border border-[#E2DFD5] bg-white p-5 sm:p-6">
      <h2 className="mb-4 font-heading text-lg font-bold text-[#111C17]">
        {l.tableTitle}
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E2DFD5] text-xs font-semibold uppercase tracking-wide text-[#55635C]">
              <th className="py-3 pr-4">{l.colDate}</th>
              <th className="py-3 pr-4">{l.colVault}</th>
              <th className="py-3 pr-4">{l.colAmount}</th>
              <th className="py-3 pr-4">{l.colType}</th>
              <th className="py-3 pr-4">{l.colStatus}</th>
              <th className="py-3 text-right">{l.colTx}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2DFD5]">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-[#F6F4EE]/55">
                <td className="py-3.5 pr-4 font-mono-num text-xs text-[#55635C]">
                  {row.date}
                </td>
                <td className="py-3.5 pr-4">
                  <div className="font-semibold text-[#111C17]">
                    {row.milestoneTitle}
                  </div>
                  <div className="text-xs text-[#55635C]">{row.vaultTitle}</div>
                </td>
                <td className="py-3.5 pr-4 font-mono-num font-bold text-[#0F2F21]">
                  {row.amountUsdc.toFixed(2)} USDC
                </td>
                <td className="py-3.5 pr-4">
                  <span className="rounded-md border border-[#E2DFD5] bg-[#F6F4EE] px-2 py-0.5 text-[11px] font-semibold text-[#55635C]">
                    {row.kind === "proof"
                      ? t.app.parent.kindProof
                      : t.app.parent.kindRoutine}
                  </span>
                </td>
                <td className="py-3.5 pr-4">
                  {row.status === "released" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#0F2F21]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#0F2F21]">
                      <CheckCircle2 className="h-3 w-3" />
                      {t.app.parent.statusReleased}
                    </span>
                  )}
                  {row.status === "pending_approval" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#B8913E]/18 px-2.5 py-0.5 text-[11px] font-semibold text-[#7A5C18]">
                      <Clock className="h-3 w-3" />
                      {t.app.parent.statusPending}
                    </span>
                  )}
                  {row.status === "locked" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E2DFD5]/70 px-2.5 py-0.5 text-[11px] font-semibold text-[#55635C]">
                      <Lock className="h-3 w-3" />
                      {t.app.parent.statusLocked}
                    </span>
                  )}
                </td>
                <td className="py-3.5 text-right">
                  <a
                    href={getExplorerTxUrl(row.txHash)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-[#E2DFD5] bg-white px-2.5 py-1 font-mono-num text-[11px] font-semibold text-[#0F2F21] hover:border-[#0F2F21]"
                  >
                    {shortenAddress(row.txHash, 5, 4)}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
