"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  CreditCard,
  ExternalLink,
  GraduationCap,
  Landmark,
  PieChart,
  Users,
} from "lucide-react";
import type { CurrencyCode, StudentDebt } from "@/types/bridge";
import { useLanguage } from "@/lib/i18n";
import { useRates } from "@/hooks/useRates";
import { useWallet } from "@/hooks/useWallet";
import { useEscrowFlow } from "@/hooks/useEscrowFlow";
import { useStudentStore } from "@/lib/student-store";
import { sendStellarPayment } from "@/lib/stellar-pay";
import { getExplorerTxUrl } from "@/lib/stellar-config";
import { ParentPanel } from "@/components/app/ParentPanel";
import { StudentVaultTab } from "@/components/app/StudentVaultTab";
import { BudgetTab } from "@/components/app/BudgetTab";
import { DebtsTab } from "@/components/app/DebtsTab";

type RoleMode = "parent" | "student";
type StudentTab = "vault" | "budget" | "debts";

export default function AppWorkspacePage() {
  const { t } = useLanguage();
  const { rates, formatConverted, source } = useRates();
  const { address, signXdr, connectCavos, refreshBalance } = useWallet();
  const {
    vaults,
    status,
    lastTxHash,
    errorMessage,
    totalReleasedUsdc,
    createVault,
    submitEvidence,
    approveAndRelease,
    claimRoutineTranche,
    clearError,
  } = useEscrowFlow();
  const {
    expenses,
    debts,
    budgets,
    addExpense,
    deleteExpense,
    addDebt,
    markDebtPaid,
    deleteDebt,
  } = useStudentStore();

  const [role, setRole] = useState<RoleMode>("parent");
  const [studentTab, setStudentTab] = useState<StudentTab>("vault");
  const [currency, setCurrency] = useState<CurrencyCode>("TRY");
  const [payingDebtId, setPayingDebtId] = useState<string | null>(null);
  const [payError, setPayError] = useState<string | null>(null);

  const isBusy = status === "signing" || status === "submitting";

  const handlePayDebtWithStellar = async (debt: StudentDebt) => {
    if (!debt.creditorAddress) return;
    setPayError(null);
    setPayingDebtId(debt.id);
    try {
      let sender = address;
      if (!sender) {
        await connectCavos();
      }
      sender = address;
      if (!sender) {
        setPayError(
          "Wallet connected! Please click 'Pay with Stellar' once more to sign the Testnet transfer."
        );
        return;
      }

      const result = await sendStellarPayment({
        from: sender,
        to: debt.creditorAddress,
        amount: debt.amountUsdc,
        memo: `NestPay:${debt.title.slice(0, 18)}`,
        signXdr,
      });

      markDebtPaid(debt.id, result.txHash);
      await refreshBalance(sender);
    } catch (err) {
      setPayError(
        err instanceof Error
          ? err.message
          : "Stellar Testnet payment failed. Ensure your Testnet account is funded via Friendbot."
      );
    } finally {
      setPayingDebtId(null);
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 sm:py-10 lg:px-10">
      {/* Header + Role Switcher */}
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E2DFD5] pb-6 md:flex-row md:items-end">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-[#111C17] sm:text-3xl">
            {t.app.title}
          </h1>
          <p className="mt-1 text-sm text-[#55635C]">{t.app.subtitle}</p>
        </div>

        <div className="inline-flex w-full rounded-xl border border-[#E2DFD5] bg-white p-1 md:w-auto">
          <button
            type="button"
            onClick={() => setRole("parent")}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm md:flex-initial ${
              role === "parent"
                ? "bg-[#0F2F21] text-[#F6F4EE]"
                : "text-[#55635C] hover:text-[#111C17]"
            }`}
          >
            <Users className="h-4 w-4" />
            {t.app.roleParent}
          </button>
          <button
            type="button"
            onClick={() => setRole("student")}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm md:flex-initial ${
              role === "student"
                ? "bg-[#0F2F21] text-[#F6F4EE]"
                : "text-[#55635C] hover:text-[#111C17]"
            }`}
          >
            <GraduationCap className="h-4 w-4" />
            {t.app.roleStudent}
          </button>
        </div>
      </div>

      {/* Transaction feedback banner */}
      {lastTxHash && status === "confirmed" && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#0F2F21]/25 bg-[#0F2F21]/8 px-4 py-3 text-xs text-[#0F2F21]">
          <div className="flex items-center gap-2 font-semibold">
            <CheckCircle2 className="h-4 w-4 text-[#1D4D37]" />
            <span>
              Transaction confirmed on Stellar Testnet:{" "}
              <span className="font-mono-num">
                {lastTxHash.slice(0, 10)}...{lastTxHash.slice(-8)}
              </span>
            </span>
          </div>
          <a
            href={getExplorerTxUrl(lastTxHash)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-semibold underline"
          >
            Verify on Stellar Expert <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      )}

      {errorMessage && (
        <div className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-[#B4433B]/30 bg-[#B4433B]/8 px-4 py-3 text-xs text-[#B4433B]">
          <span>{errorMessage}</span>
          <button
            type="button"
            onClick={clearError}
            className="font-semibold underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Parent View */}
      {role === "parent" ? (
        <ParentPanel
          vaults={vaults}
          currency={currency}
          formatConverted={formatConverted}
          isBusy={isBusy}
          onCreateVault={createVault}
          onApproveAndRelease={approveAndRelease}
        />
      ) : (
        /* Student View with 3 Tabs */
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setStudentTab("vault")}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                  studentTab === "vault"
                    ? "border-[#0F2F21] bg-[#0F2F21] text-[#F6F4EE]"
                    : "border-[#E2DFD5] bg-white text-[#55635C] hover:border-[#0F2F21] hover:text-[#111C17]"
                }`}
              >
                <Landmark className="h-4 w-4" />
                {t.app.tabVault}
              </button>
              <button
                type="button"
                onClick={() => setStudentTab("budget")}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                  studentTab === "budget"
                    ? "border-[#0F2F21] bg-[#0F2F21] text-[#F6F4EE]"
                    : "border-[#E2DFD5] bg-white text-[#55635C] hover:border-[#0F2F21] hover:text-[#111C17]"
                }`}
              >
                <PieChart className="h-4 w-4" />
                {t.app.tabBudget}
              </button>
              <button
                type="button"
                onClick={() => setStudentTab("debts")}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                  studentTab === "debts"
                    ? "border-[#0F2F21] bg-[#0F2F21] text-[#F6F4EE]"
                    : "border-[#E2DFD5] bg-white text-[#55635C] hover:border-[#0F2F21] hover:text-[#111C17]"
                }`}
              >
                <CreditCard className="h-4 w-4" />
                {t.app.tabDebts}
              </button>
            </div>

            {studentTab !== "vault" && (
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-lg border border-[#E2DFD5] bg-white px-3 py-1.5 font-mono-num text-xs font-semibold text-[#0F2F21]">
                  1 USDC = {formatConverted(1, currency)}
                </span>
                <div className="flex items-center gap-1 rounded-lg border border-[#E2DFD5] bg-white p-1">
                  {(["TRY", "EUR", "CLP", "USD"] as CurrencyCode[]).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCurrency(c)}
                      className={`rounded-md px-2.5 py-1 font-mono-num text-xs font-semibold transition-colors cursor-pointer ${
                        currency === c
                          ? "bg-[#0F2F21] text-[#F6F4EE]"
                          : "text-[#55635C] hover:text-[#111C17]"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {studentTab === "vault" && (
            <StudentVaultTab
              vaults={vaults}
              currency={currency}
              rates={rates}
              onCurrencyChange={setCurrency}
              formatConverted={formatConverted}
              oracleSource={source}
              isBusy={isBusy}
              onClaimRoutine={claimRoutineTranche}
              onSubmitEvidence={submitEvidence}
            />
          )}

          {studentTab === "budget" && (
            <BudgetTab
              claimedUsdc={totalReleasedUsdc}
              expenses={expenses}
              budgets={budgets}
              currency={currency}
              formatConverted={formatConverted}
              onAddExpense={addExpense}
              onDeleteExpense={deleteExpense}
            />
          )}

          {studentTab === "debts" && (
            <DebtsTab
              debts={debts}
              currency={currency}
              formatConverted={formatConverted}
              onAddDebt={addDebt}
              onMarkPaid={markDebtPaid}
              onDeleteDebt={deleteDebt}
              onPayWithStellar={handlePayDebtWithStellar}
              payingDebtId={payingDebtId}
              payError={payError}
            />
          )}
        </div>
      )}
    </div>
  );
}
