"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  FileCheck2,
  Lock,
  Plus,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import type {
  AllowanceMilestone,
  AllowanceVault,
  CurrencyCode,
  MilestoneKind,
} from "@/types/bridge";
import { useLanguage } from "@/lib/i18n";
import {
  getExplorerContractUrl,
  getExplorerTxUrl,
  shortenAddress,
} from "@/lib/stellar-config";
import type { CreateVaultInput } from "@/hooks/useEscrowFlow";

interface ParentPanelProps {
  vaults: AllowanceVault[];
  currency: CurrencyCode;
  formatConverted: (amountUsdc: number, currency: CurrencyCode) => string;
  isBusy: boolean;
  onCreateVault: (input: CreateVaultInput) => Promise<AllowanceVault | null>;
  onApproveAndRelease: (contractId: string, milestoneIndex: number) => Promise<void>;
}

interface DraftMilestone {
  title: string;
  amountUsdc: number;
  kind: MilestoneKind;
  dueDate: string;
}

const DEFAULT_STUDENT_ADDR =
  "GAIH3ULLFQ4DGSECF2AR555KZ4KNDGEKN4AFI4SU2M7B43MGK3QJZNSR";

function buildRoutineTemplate(total: number): DraftMilestone[] {
  const perWeek = Number((total / 4).toFixed(2));
  return [
    { title: "Week 1 Allowance", amountUsdc: perWeek, kind: "routine", dueDate: "2026-12-01" },
    { title: "Week 2 Allowance", amountUsdc: perWeek, kind: "routine", dueDate: "2026-12-08" },
    { title: "Week 3 Allowance", amountUsdc: perWeek, kind: "routine", dueDate: "2026-12-15" },
    { title: "Week 4 Allowance", amountUsdc: perWeek, kind: "routine", dueDate: "2026-12-22" },
  ];
}

function buildRentTemplate(total: number): DraftMilestone[] {
  const rentShare = Math.round(total * 0.4);
  const weekly = Number(((total - rentShare) / 3).toFixed(2));
  return [
    { title: "Week 1 Living", amountUsdc: weekly, kind: "routine", dueDate: "2026-12-01" },
    { title: "Week 2 Living", amountUsdc: weekly, kind: "routine", dueDate: "2026-12-08" },
    { title: "Week 3 Living", amountUsdc: weekly, kind: "routine", dueDate: "2026-12-15" },
    {
      title: "Monthly Rent (Proof Required)",
      amountUsdc: rentShare,
      kind: "proof",
      dueDate: "2026-12-20",
    },
  ];
}

export function ParentPanel({
  vaults,
  currency,
  formatConverted,
  isBusy,
  onCreateVault,
  onApproveAndRelease,
}: ParentPanelProps) {
  const { t } = useLanguage();
  const p = t.app.parent;

  const [title, setTitle] = useState("December Allowance — Berlin");
  const [studentAddress, setStudentAddress] = useState(DEFAULT_STUDENT_ADDR);
  const [totalAmount, setTotalAmount] = useState("400");
  const [milestones, setMilestones] = useState<DraftMilestone[]>(() =>
    buildRentTemplate(400)
  );
  const [activeActionKey, setActiveActionKey] = useState<string | null>(null);

  const computedTotal = milestones.reduce(
    (sum, m) => sum + Number(m.amountUsdc || 0),
    0
  );

  const applyTemplate = (kind: "routine" | "rent") => {
    const num = Math.max(40, Number(totalAmount) || 400);
    setMilestones(
      kind === "routine" ? buildRoutineTemplate(num) : buildRentTemplate(num)
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || milestones.length === 0) return;
    await onCreateVault({
      title: title.trim(),
      studentAddress: studentAddress.trim() || DEFAULT_STUDENT_ADDR,
      milestones: milestones.map((m, index) => ({
        index,
        title: m.title.trim() || `Tranche #${index + 1}`,
        amountUsdc: Number(m.amountUsdc) || 0,
        kind: m.kind,
        dueDate: m.dueDate,
      })),
    });
  };

  const renderStatusBadge = (status: AllowanceMilestone["status"]) => {
    if (status === "released") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-[#0F2F21]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#0F2F21]">
          <CheckCircle2 className="h-3 w-3" />
          {p.statusReleased}
        </span>
      );
    }
    if (status === "pending_approval") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-[#B8913E]/18 px-2.5 py-0.5 text-[11px] font-semibold text-[#7A5C18]">
          <Clock className="h-3 w-3" />
          {p.statusPending}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#E2DFD5]/70 px-2.5 py-0.5 text-[11px] font-semibold text-[#55635C]">
        <Lock className="h-3 w-3" />
        {p.statusLocked}
      </span>
    );
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left: Create Vault Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#E2DFD5] bg-white p-5 sm:p-6 lg:col-span-5"
      >
        <div className="mb-5 border-b border-[#E2DFD5] pb-4">
          <h2 className="font-heading text-lg font-bold text-[#111C17]">
            {p.createTitle}
          </h2>
          <p className="mt-1 text-xs text-[#55635C]">{p.createSubtitle}</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#111C17]">
              {p.vaultTitle}
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={p.vaultTitlePlaceholder}
              className="w-full rounded-lg border border-[#E2DFD5] bg-[#F6F4EE]/60 px-3 py-2 text-sm text-[#111C17] outline-none focus:border-[#0F2F21]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#111C17]">
              {p.studentAddr}
            </label>
            <input
              type="text"
              required
              value={studentAddress}
              onChange={(e) => setStudentAddress(e.target.value)}
              className="w-full rounded-lg border border-[#E2DFD5] bg-[#F6F4EE]/60 px-3 py-2 font-mono-num text-xs text-[#111C17] outline-none focus:border-[#0F2F21]"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#111C17]">
                {p.totalUsdc}
              </label>
              <input
                type="number"
                min={20}
                step="10"
                value={totalAmount}
                onChange={(e) => setTotalAmount(e.target.value)}
                className="w-full rounded-lg border border-[#E2DFD5] bg-[#F6F4EE]/60 px-3 py-2 font-mono-num text-sm font-semibold text-[#111C17] outline-none focus:border-[#0F2F21]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#111C17]">
                {p.templates}
              </label>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => applyTemplate("routine")}
                  className="flex-1 rounded-lg border border-[#E2DFD5] bg-[#F6F4EE] px-2 py-2 text-[11px] font-semibold text-[#111C17] transition-colors hover:border-[#0F2F21] cursor-pointer"
                >
                  {p.tplRoutine}
                </button>
                <button
                  type="button"
                  onClick={() => applyTemplate("rent")}
                  className="flex-1 rounded-lg border border-[#0F2F21]/30 bg-[#0F2F21]/8 px-2 py-2 text-[11px] font-semibold text-[#0F2F21] transition-colors hover:bg-[#0F2F21]/14 cursor-pointer"
                >
                  {p.tplRent}
                </button>
              </div>
            </div>
          </div>

          {/* Milestones editor */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#111C17]">
                {p.milestonesLabel} ({milestones.length})
              </span>
              <button
                type="button"
                onClick={() =>
                  setMilestones((prev) => [
                    ...prev,
                    {
                      title: `Tranche #${prev.length + 1}`,
                      amountUsdc: 50,
                      kind: "routine",
                      dueDate: "2026-12-28",
                    },
                  ])
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2F21] hover:underline cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" /> Add
              </button>
            </div>

            <div className="space-y-2">
              {milestones.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#E2DFD5] bg-[#F6F4EE]/55 p-2.5"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={m.title}
                      onChange={(e) =>
                        setMilestones((prev) =>
                          prev.map((row, i) =>
                            i === idx ? { ...row, title: e.target.value } : row
                          )
                        )
                      }
                      className="min-w-0 flex-1 rounded-md border border-[#E2DFD5] bg-white px-2.5 py-1.5 text-xs text-[#111C17] outline-none focus:border-[#0F2F21]"
                    />
                    <input
                      type="number"
                      min={1}
                      value={m.amountUsdc}
                      onChange={(e) =>
                        setMilestones((prev) =>
                          prev.map((row, i) =>
                            i === idx
                              ? { ...row, amountUsdc: Number(e.target.value) }
                              : row
                          )
                        )
                      }
                      className="w-20 rounded-md border border-[#E2DFD5] bg-white px-2 py-1.5 font-mono-num text-xs font-semibold text-[#111C17] outline-none focus:border-[#0F2F21]"
                    />
                    {milestones.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setMilestones((prev) =>
                            prev.filter((_, i) => i !== idx)
                          )
                        }
                        className="p-1 text-[#55635C] hover:text-[#B4433B] cursor-pointer"
                        aria-label="Remove milestone"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <select
                      value={m.kind}
                      onChange={(e) =>
                        setMilestones((prev) =>
                          prev.map((row, i) =>
                            i === idx
                              ? { ...row, kind: e.target.value as MilestoneKind }
                              : row
                          )
                        )
                      }
                      className="rounded-md border border-[#E2DFD5] bg-white px-2 py-1 text-[11px] font-medium text-[#111C17] outline-none"
                    >
                      <option value="routine">{p.kindRoutine}</option>
                      <option value="proof">{p.kindProof}</option>
                    </select>
                    <input
                      type="date"
                      value={m.dueDate}
                      onChange={(e) =>
                        setMilestones((prev) =>
                          prev.map((row, i) =>
                            i === idx ? { ...row, dueDate: e.target.value } : row
                          )
                        )
                      }
                      className="rounded-md border border-[#E2DFD5] bg-white px-2 py-1 font-mono-num text-[11px] text-[#55635C] outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-[#0F2F21]/15 bg-[#0F2F21]/5 px-3.5 py-2.5 text-xs">
            <span className="font-medium text-[#55635C]">Total to Lock</span>
            <div className="text-right">
              <div className="font-mono-num text-sm font-bold text-[#0F2F21]">
                {computedTotal.toFixed(2)} USDC
              </div>
              <div className="font-mono-num text-[11px] text-[#55635C]">
                ≈ {formatConverted(computedTotal, currency)}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isBusy}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F2F21] px-4 py-3 text-sm font-semibold text-[#F6F4EE] transition-colors hover:bg-[#1D4D37] cursor-pointer disabled:opacity-60"
          >
            <ShieldCheck className="h-4 w-4 text-[#B8913E]" />
            {isBusy ? p.deploying : p.deployBtn}
          </button>
        </div>
      </form>

      {/* Right: Active Vaults */}
      <div className="space-y-4 lg:col-span-7">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-[#111C17]">
            {p.activeVaults} ({vaults.length})
          </h2>
        </div>

        {vaults.map((vault) => {
          const pct =
            vault.totalUsdc > 0
              ? Math.round((vault.releasedUsdc / vault.totalUsdc) * 100)
              : 0;

          return (
            <div
              key={vault.contractId}
              className="rounded-2xl border border-[#E2DFD5] bg-white p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E2DFD5] pb-4">
                <div>
                  <h3 className="font-heading text-base font-bold text-[#111C17]">
                    {vault.title}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#55635C]">
                    <span className="font-mono-num">
                      Student: {shortenAddress(vault.studentAddress, 6, 4)}
                    </span>
                    <a
                      href={getExplorerContractUrl(vault.contractId)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono-num text-[#0F2F21] hover:underline"
                    >
                      {shortenAddress(vault.contractId, 6, 4)}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-mono-num text-base font-bold text-[#0F2F21]">
                    {vault.releasedUsdc.toFixed(2)} / {vault.totalUsdc.toFixed(2)}{" "}
                    USDC
                  </div>
                  <div className="font-mono-num text-[11px] text-[#55635C]">
                    ≈ {formatConverted(vault.totalUsdc, currency)}
                  </div>
                </div>
              </div>

              {/* Progress bar */}
              <div className="my-3.5">
                <div className="mb-1 flex justify-between text-[11px] font-medium text-[#55635C]">
                  <span>
                    {p.released}: {pct}%
                  </span>
                  <a
                    href={getExplorerTxUrl(vault.deployTxHash)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#0F2F21] hover:underline"
                  >
                    Deploy Tx <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#E2DFD5]">
                  <div
                    className="h-full rounded-full bg-[#0F2F21] transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              {/* Tranches */}
              <div className="space-y-2.5">
                {vault.milestones.map((m) => {
                  const key = `${vault.contractId}-${m.index}`;
                  const isWorking = activeActionKey === key;

                  return (
                    <div
                      key={m.index}
                      className="rounded-xl border border-[#E2DFD5] bg-[#F6F4EE]/50 p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-mono-num text-xs font-bold text-[#55635C]">
                            0{m.index + 1}
                          </span>
                          <span className="text-sm font-semibold text-[#111C17]">
                            {m.title}
                          </span>
                          <span className="rounded-md border border-[#E2DFD5] bg-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#55635C]">
                            {m.kind === "proof" ? p.kindProof : p.kindRoutine}
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono-num text-sm font-bold text-[#111C17]">
                            {m.amountUsdc.toFixed(2)} USDC
                          </span>
                          {renderStatusBadge(m.status)}
                        </div>
                      </div>

                      {m.evidenceNote && (
                        <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-[#B8913E]/30 bg-[#B8913E]/10 px-3 py-2 text-xs text-[#5A4210]">
                          <FileCheck2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B8913E]" />
                          <div>
                            <strong className="font-semibold">
                              {p.evidenceSubmitted}:
                            </strong>{" "}
                            {m.evidenceNote}
                          </div>
                        </div>
                      )}

                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-mono-num text-[#55635C]">
                          Due {m.dueDate} · ≈ {formatConverted(m.amountUsdc, currency)}
                        </span>

                        <div className="flex items-center gap-2">
                          {m.txHash && (
                            <a
                              href={getExplorerTxUrl(m.txHash)}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-md border border-[#E2DFD5] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F2F21] hover:border-[#0F2F21]"
                            >
                              {p.viewExplorer} <ExternalLink className="h-3 w-3" />
                            </a>
                          )}

                          {m.status === "pending_approval" && (
                            <button
                              type="button"
                              disabled={isBusy || isWorking}
                              onClick={async () => {
                                setActiveActionKey(key);
                                await onApproveAndRelease(
                                  vault.contractId,
                                  m.index
                                );
                                setActiveActionKey(null);
                              }}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2F21] px-3 py-1.5 text-xs font-semibold text-[#F6F4EE] transition-colors hover:bg-[#1D4D37] cursor-pointer disabled:opacity-60"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#B8913E]" />
                              {isWorking ? p.approving : p.approveRelease}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
