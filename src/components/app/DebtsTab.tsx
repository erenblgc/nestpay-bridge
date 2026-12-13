"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  PlusCircle,
  Repeat,
  Send,
  Trash2,
} from "lucide-react";
import type { CurrencyCode, StudentDebt } from "@/types/bridge";
import { useLanguage } from "@/lib/i18n";
import { getExplorerTxUrl, shortenAddress } from "@/lib/stellar-config";

interface DebtsTabProps {
  debts: StudentDebt[];
  currency: CurrencyCode;
  formatConverted: (amountUsdc: number, currency: CurrencyCode) => string;
  onAddDebt: (input: Omit<StudentDebt, "id" | "paid" | "paidTxHash">) => void;
  onMarkPaid: (id: string, txHash?: string) => void;
  onDeleteDebt: (id: string) => void;
  onPayWithStellar: (debt: StudentDebt) => Promise<void>;
  payingDebtId: string | null;
  payError: string | null;
}

export function DebtsTab({
  debts,
  currency,
  formatConverted,
  onAddDebt,
  onMarkPaid,
  onDeleteDebt,
  onPayWithStellar,
  payingDebtId,
  payError,
}: DebtsTabProps) {
  const { t } = useLanguage();
  const d = t.app.debts;

  const [creditorName, setCreditorName] = useState("");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [creditorAddress, setCreditorAddress] = useState("");
  const [recurring, setRecurring] = useState(false);

  const openTotal = debts
    .filter((item) => !item.paid)
    .reduce((sum, item) => sum + item.amountUsdc, 0);
  const settledCount = debts.filter((item) => item.paid).length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(amount);
    if (!creditorName.trim() || !title.trim() || !Number.isFinite(numeric) || numeric <= 0) {
      return;
    }
    onAddDebt({
      creditorName: creditorName.trim(),
      title: title.trim(),
      amountUsdc: numeric,
      dueDate,
      recurring,
      creditorAddress: creditorAddress.trim() || undefined,
    });
    setCreditorName("");
    setTitle("");
    setAmount("");
    setCreditorAddress("");
    setRecurring(false);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left: Add Debt Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#E2DFD5] bg-white p-5 lg:col-span-5"
      >
        <h3 className="mb-4 font-heading text-base font-bold text-[#111C17]">
          {d.addTitle}
        </h3>

        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#111C17]">
              {d.creditor}
            </label>
            <input
              type="text"
              required
              value={creditorName}
              onChange={(e) => setCreditorName(e.target.value)}
              placeholder={d.creditorPlaceholder}
              className="w-full rounded-lg border border-[#E2DFD5] bg-[#F6F4EE]/60 px-3 py-2 text-sm text-[#111C17] outline-none focus:border-[#0F2F21]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#111C17]">
              {d.itemTitle}
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={d.itemPlaceholder}
              className="w-full rounded-lg border border-[#E2DFD5] bg-[#F6F4EE]/60 px-3 py-2 text-sm text-[#111C17] outline-none focus:border-[#0F2F21]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#111C17]">
                {d.amountUsdc}
              </label>
              <input
                type="number"
                required
                min={0.5}
                step="0.5"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="25.00"
                className="w-full rounded-lg border border-[#E2DFD5] bg-[#F6F4EE]/60 px-3 py-2 font-mono-num text-sm text-[#111C17] outline-none focus:border-[#0F2F21]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#111C17]">
                {d.dueDate}
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full rounded-lg border border-[#E2DFD5] bg-[#F6F4EE]/60 px-3 py-2 font-mono-num text-xs text-[#111C17] outline-none focus:border-[#0F2F21]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#111C17]">
              {d.stellarAddr}
            </label>
            <input
              type="text"
              value={creditorAddress}
              onChange={(e) => setCreditorAddress(e.target.value)}
              placeholder="G..."
              className="w-full rounded-lg border border-[#E2DFD5] bg-[#F6F4EE]/60 px-3 py-2 font-mono-num text-xs text-[#111C17] outline-none focus:border-[#0F2F21]"
            />
          </div>

          <label className="flex items-center gap-2 pt-1 text-xs font-medium text-[#55635C] cursor-pointer">
            <input
              type="checkbox"
              checked={recurring}
              onChange={(e) => setRecurring(e.target.checked)}
              className="h-4 w-4 accent-[#0F2F21]"
            />
            {d.recurring}
          </label>

          <button
            type="submit"
            className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F2F21] px-4 py-2.5 text-sm font-semibold text-[#F6F4EE] transition-colors hover:bg-[#1D4D37] cursor-pointer"
          >
            <PlusCircle className="h-4 w-4 text-[#B8913E]" />
            {d.addBtn}
          </button>
        </div>
      </form>

      {/* Right: Debts List */}
      <div className="space-y-4 lg:col-span-7">
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[#E2DFD5] bg-white p-4">
            <div className="text-xs text-[#55635C]">{d.openTotal}</div>
            <div className="mt-1 font-mono-num text-xl font-bold text-[#0F2F21]">
              {openTotal.toFixed(2)} USDC
            </div>
            <div className="font-mono-num text-[11px] text-[#55635C]">
              ≈ {formatConverted(openTotal, currency)}
            </div>
          </div>
          <div className="rounded-2xl border border-[#E2DFD5] bg-white p-4">
            <div className="text-xs text-[#55635C]">{d.paidCount}</div>
            <div className="mt-1 font-mono-num text-xl font-bold text-[#111C17]">
              {settledCount} / {debts.length}
            </div>
            <div className="text-[11px] text-[#55635C]">
              1-click Stellar P2P ready
            </div>
          </div>
        </div>

        {payError && (
          <div className="rounded-xl border border-[#B4433B]/30 bg-[#B4433B]/8 px-4 py-3 text-xs text-[#B4433B]">
            {payError}
          </div>
        )}

        <div className="rounded-2xl border border-[#E2DFD5] bg-white p-5">
          <h3 className="mb-4 font-heading text-base font-bold text-[#111C17]">
            {d.listTitle}
          </h3>

          <div className="space-y-3">
            {debts.map((debt) => {
              const isPaying = payingDebtId === debt.id;

              return (
                <div
                  key={debt.id}
                  className={`rounded-xl border p-4 transition-colors ${
                    debt.paid
                      ? "border-[#E2DFD5] bg-[#F6F4EE]/45 opacity-80"
                      : "border-[#E2DFD5] bg-[#F6F4EE]/70"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-[#111C17]">
                          {debt.creditorName}
                        </span>
                        {debt.recurring && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-[#E2DFD5] bg-white px-2 py-0.5 text-[10px] font-semibold text-[#55635C]">
                            <Repeat className="h-2.5 w-2.5" />
                            {d.recurringBadge}
                          </span>
                        )}
                        {debt.paid && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#0F2F21]/10 px-2 py-0.5 text-[10px] font-semibold text-[#0F2F21]">
                            <CheckCircle2 className="h-3 w-3" />
                            {d.paidBadge}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-[#55635C]">{debt.title}</p>
                      <div className="mt-1 flex flex-wrap items-center gap-2 font-mono-num text-[11px] text-[#55635C]">
                        <span>Due {debt.dueDate}</span>
                        {debt.creditorAddress && (
                          <span>
                            · {shortenAddress(debt.creditorAddress, 6, 4)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-mono-num text-base font-bold text-[#0F2F21]">
                        {debt.amountUsdc.toFixed(2)} USDC
                      </div>
                      <div className="font-mono-num text-[11px] text-[#55635C]">
                        ≈ {formatConverted(debt.amountUsdc, currency)}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2DFD5] pt-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {!debt.paid && (
                        <>
                          <button
                            type="button"
                            onClick={() => onMarkPaid(debt.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#E2DFD5] bg-white px-3 py-1.5 text-xs font-semibold text-[#111C17] hover:border-[#0F2F21] cursor-pointer"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#1D4D37]" />
                            {d.markPaid}
                          </button>

                          {debt.creditorAddress && (
                            <button
                              type="button"
                              disabled={isPaying}
                              onClick={() => onPayWithStellar(debt)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2F21] px-3.5 py-1.5 text-xs font-semibold text-[#F6F4EE] transition-colors hover:bg-[#1D4D37] cursor-pointer disabled:opacity-60"
                            >
                              <Send className="h-3.5 w-3.5 text-[#B8913E]" />
                              {isPaying ? d.paying : d.payStellar}
                            </button>
                          )}
                        </>
                      )}

                      {debt.paidTxHash && (
                        <a
                          href={getExplorerTxUrl(debt.paidTxHash)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-[#E2DFD5] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F2F21] hover:border-[#0F2F21]"
                        >
                          Stellar Expert <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onDeleteDebt(debt.id)}
                      className="rounded-lg p-1.5 text-[#55635C] hover:bg-[#B4433B]/10 hover:text-[#B4433B] cursor-pointer"
                      aria-label="Delete obligation"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
