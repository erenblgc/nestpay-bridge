"use client";

import React, { useState } from "react";
import { PlusCircle, Trash2, TrendingDown, Wallet, PiggyBank } from "lucide-react";
import type {
  CategoryBudgets,
  CurrencyCode,
  ExpenseCategory,
  StudentExpense,
} from "@/types/bridge";
import { useLanguage } from "@/lib/i18n";

interface BudgetTabProps {
  claimedUsdc: number;
  expenses: StudentExpense[];
  budgets: CategoryBudgets;
  currency: CurrencyCode;
  formatConverted: (amountUsdc: number, currency: CurrencyCode) => string;
  onAddExpense: (input: Omit<StudentExpense, "id">) => void;
  onDeleteExpense: (id: string) => void;
}

const CATEGORIES: ExpenseCategory[] = [
  "rent",
  "food",
  "transport",
  "books",
  "savings",
  "other",
];

export function BudgetTab({
  claimedUsdc,
  expenses,
  budgets,
  currency,
  formatConverted,
  onAddExpense,
  onDeleteExpense,
}: BudgetTabProps) {
  const { t } = useLanguage();
  const b = t.app.budget;

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<ExpenseCategory>("food");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [note, setNote] = useState("");

  const totalSpent = expenses.reduce((sum, e) => sum + e.amountUsdc, 0);
  const remaining = claimedUsdc - totalSpent;

  const spentByCategory = CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat] = expenses
        .filter((e) => e.category === cat)
        .reduce((s, e) => s + e.amountUsdc, 0);
      return acc;
    },
    {} as Record<ExpenseCategory, number>
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(amount);
    if (!title.trim() || !Number.isFinite(numeric) || numeric <= 0) return;
    onAddExpense({
      title: title.trim(),
      amountUsdc: numeric,
      category,
      date,
      note: note.trim() || undefined,
    });
    setTitle("");
    setAmount("");
    setNote("");
  };

  return (
    <div className="space-y-6">
      {/* 3 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#E2DFD5] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[#55635C]">
            <span>{b.claimedAllowance}</span>
            <Wallet className="h-4 w-4 text-[#0F2F21]" />
          </div>
          <div className="mt-2 font-mono-num text-2xl font-bold text-[#0F2F21]">
            {claimedUsdc.toFixed(2)} USDC
          </div>
          <div className="mt-0.5 font-mono-num text-xs text-[#55635C]">
            ≈ {formatConverted(claimedUsdc, currency)}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2DFD5] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[#55635C]">
            <span>{b.totalSpent}</span>
            <TrendingDown className="h-4 w-4 text-[#B8913E]" />
          </div>
          <div className="mt-2 font-mono-num text-2xl font-bold text-[#111C17]">
            {totalSpent.toFixed(2)} USDC
          </div>
          <div className="mt-0.5 font-mono-num text-xs text-[#55635C]">
            ≈ {formatConverted(totalSpent, currency)}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2DFD5] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[#55635C]">
            <span>{b.remainingBalance}</span>
            <PiggyBank className="h-4 w-4 text-[#1D4D37]" />
          </div>
          <div
            className={`mt-2 font-mono-num text-2xl font-bold ${
              remaining < 0 ? "text-[#B4433B]" : "text-[#0F2F21]"
            }`}
          >
            {remaining.toFixed(2)} USDC
          </div>
          <div className="mt-0.5 font-mono-num text-xs text-[#55635C]">
            ≈ {formatConverted(remaining, currency)}
          </div>
        </div>
      </div>

      {/* Category Progress + Add Expense */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-[#E2DFD5] bg-white p-5 lg:col-span-7">
          <h3 className="mb-4 font-heading text-base font-bold text-[#111C17]">
            {b.categoryTitle}
          </h3>
          <div className="space-y-4">
            {CATEGORIES.map((cat) => {
              const spent = spentByCategory[cat];
              const limit = budgets[cat] || 1;
              const pct = Math.min(100, Math.round((spent / limit) * 100));
              const over = spent > limit;

              return (
                <div key={cat}>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#111C17]">
                      {b.categories[cat]}
                    </span>
                    <span
                      className={`font-mono-num font-semibold ${
                        over ? "text-[#B4433B]" : "text-[#55635C]"
                      }`}
                    >
                      {spent.toFixed(2)} / {limit.toFixed(0)} USDC ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#F6F4EE]">
                    <div
                      className={`h-full rounded-full transition-all ${
                        over ? "bg-[#B4433B]" : "bg-[#0F2F21]"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Add Expense Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#E2DFD5] bg-white p-5 lg:col-span-5"
        >
          <h3 className="mb-4 font-heading text-base font-bold text-[#111C17]">
            {b.addExpense}
          </h3>
          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#111C17]">
                {b.expenseTitle}
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={b.expensePlaceholder}
                className="w-full rounded-lg border border-[#E2DFD5] bg-[#F6F4EE]/60 px-3 py-2 text-sm text-[#111C17] outline-none focus:border-[#0F2F21]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#111C17]">
                  {b.amountUsdc}
                </label>
                <input
                  type="number"
                  required
                  min={0.1}
                  step="0.5"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="24.50"
                  className="w-full rounded-lg border border-[#E2DFD5] bg-[#F6F4EE]/60 px-3 py-2 font-mono-num text-sm text-[#111C17] outline-none focus:border-[#0F2F21]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#111C17]">
                  {b.category}
                </label>
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as ExpenseCategory)
                  }
                  className="w-full rounded-lg border border-[#E2DFD5] bg-[#F6F4EE]/60 px-3 py-2 text-sm text-[#111C17] outline-none focus:border-[#0F2F21]"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {b.categories[c]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#111C17]">
                  {b.date}
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-lg border border-[#E2DFD5] bg-[#F6F4EE]/60 px-3 py-2 font-mono-num text-xs text-[#111C17] outline-none focus:border-[#0F2F21]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#111C17]">
                  {b.note}
                </label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full rounded-lg border border-[#E2DFD5] bg-[#F6F4EE]/60 px-3 py-2 text-xs text-[#111C17] outline-none focus:border-[#0F2F21]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F2F21] px-4 py-2.5 text-sm font-semibold text-[#F6F4EE] transition-colors hover:bg-[#1D4D37] cursor-pointer"
            >
              <PlusCircle className="h-4 w-4 text-[#B8913E]" />
              {b.saveExpense}
            </button>
          </div>
        </form>
      </div>

      {/* Expense History */}
      <div className="rounded-2xl border border-[#E2DFD5] bg-white p-5">
        <h3 className="mb-4 font-heading text-base font-bold text-[#111C17]">
          {b.recentExpenses} ({expenses.length})
        </h3>
        {expenses.length === 0 ? (
          <p className="py-6 text-center text-sm text-[#55635C]">
            {b.noExpenses}
          </p>
        ) : (
          <div className="divide-y divide-[#E2DFD5]">
            {expenses.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-[#111C17]">
                      {item.title}
                    </span>
                    <span className="rounded-md border border-[#E2DFD5] bg-[#F6F4EE] px-2 py-0.5 text-[11px] font-medium text-[#55635C]">
                      {b.categories[item.category]}
                    </span>
                  </div>
                  <div className="mt-0.5 font-mono-num text-xs text-[#55635C]">
                    {item.date}
                    {item.note ? ` · ${item.note}` : ""}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="font-mono-num text-sm font-bold text-[#111C17]">
                      -{item.amountUsdc.toFixed(2)} USDC
                    </div>
                    <div className="font-mono-num text-[11px] text-[#55635C]">
                      ≈ {formatConverted(item.amountUsdc, currency)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteExpense(item.id)}
                    className="rounded-lg p-1.5 text-[#55635C] transition-colors hover:bg-[#B4433B]/10 hover:text-[#B4433B] cursor-pointer"
                    aria-label="Delete expense"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
