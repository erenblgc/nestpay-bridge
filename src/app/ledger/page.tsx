"use client";

import React from "react";
import {
  Activity,
  ExternalLink,
  Landmark,
  Lock,
  ShieldCheck,
  Unlock,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { useRates } from "@/hooks/useRates";
import { useEscrowFlow } from "@/hooks/useEscrowFlow";
import {
  STELLAR_CONFIG,
  getExplorerContractUrl,
} from "@/lib/stellar-config";
import { RateChart } from "@/components/ledger/RateChart";
import { EscrowTable } from "@/components/ledger/EscrowTable";

export default function LedgerPage() {
  const { t } = useLanguage();
  const l = t.ledger;
  const { history, source, updatedAt } = useRates();
  const { vaults, totalLockedUsdc, totalReleasedUsdc } = useEscrowFlow();

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 sm:py-10 lg:px-10">
      {/* Header */}
      <div className="mb-8 border-b border-[#E2DFD5] pb-6">
        <span className="font-mono-num text-xs font-bold uppercase tracking-widest text-[#B8913E]">
          {l.eyebrow}
        </span>
        <h1 className="mt-2 font-heading text-2xl font-extrabold text-[#111C17] sm:text-3xl">
          {l.title}
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-[#55635C]">{l.subtitle}</p>
      </div>

      {/* 4 KPI Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#E2DFD5] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#55635C]">
            <span>{l.kpiLocked}</span>
            <Lock className="h-4 w-4 text-[#0F2F21]" />
          </div>
          <div className="mt-2 font-mono-num text-2xl font-extrabold text-[#0F2F21]">
            {totalLockedUsdc.toFixed(2)} USDC
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2DFD5] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#55635C]">
            <span>{l.kpiReleased}</span>
            <Unlock className="h-4 w-4 text-[#1D4D37]" />
          </div>
          <div className="mt-2 font-mono-num text-2xl font-extrabold text-[#111C17]">
            {totalReleasedUsdc.toFixed(2)} USDC
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2DFD5] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#55635C]">
            <span>{l.kpiVaults}</span>
            <Landmark className="h-4 w-4 text-[#B8913E]" />
          </div>
          <div className="mt-2 font-mono-num text-2xl font-extrabold text-[#111C17]">
            {vaults.length}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2DFD5] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#55635C]">
            <span>{l.kpiFinality}</span>
            <Activity className="h-4 w-4 text-[#0F2F21]" />
          </div>
          <div className="mt-2 font-mono-num text-lg font-extrabold text-[#0F2F21]">
            {l.kpiFinalityVal}
          </div>
        </div>
      </div>

      {/* Middle 2 Columns: Chart + Protocol Parameters */}
      <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <RateChart history={history} source={source} updatedAt={updatedAt} />
        </div>

        <div className="rounded-2xl border border-[#E2DFD5] bg-white p-5 sm:p-6 lg:col-span-4">
          <div className="mb-4 flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-[#0F2F21]" />
            <h2 className="font-heading text-lg font-bold text-[#111C17]">
              {l.rulesTitle}
            </h2>
          </div>

          <dl className="divide-y divide-[#E2DFD5] text-sm">
            <div className="py-3">
              <dt className="text-xs font-semibold text-[#55635C]">
                {l.ruleNetwork}
              </dt>
              <dd className="mt-0.5 font-mono-num font-bold text-[#0F2F21]">
                Stellar Testnet (Soroban)
              </dd>
            </div>
            <div className="py-3">
              <dt className="text-xs font-semibold text-[#55635C]">
                {l.ruleEscrow}
              </dt>
              <dd className="mt-0.5 font-semibold text-[#111C17]">
                Trustless Work Multi-Release
              </dd>
            </div>
            <div className="py-3">
              <dt className="text-xs font-semibold text-[#55635C]">
                {l.ruleWallet}
              </dt>
              <dd className="mt-0.5 font-semibold text-[#111C17]">
                Cavos Passkey + Freighter
              </dd>
            </div>
            <div className="py-3">
              <dt className="text-xs font-semibold text-[#55635C]">
                {l.ruleOracle}
              </dt>
              <dd className="mt-0.5 font-semibold text-[#111C17]">
                Reflector SEP-40 Fiat Feed
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Escrow Transactions Table */}
      <div className="mb-6">
        <EscrowTable vaults={vaults} />
      </div>

      {/* Check It On-Chain Box */}
      <div className="rounded-2xl border border-[#0A2218] bg-[#0F2F21] p-6 text-[#F6F4EE]">
        <h2 className="font-heading text-lg font-bold text-white">
          {l.checkTitle}
        </h2>
        <p className="mt-1 text-xs text-[#F6F4EE]/75">{l.checkSubtitle}</p>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          <a
            href={getExplorerContractUrl(STELLAR_CONFIG.REFLECTOR_FIAT_CONTRACT)}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col justify-between rounded-xl border border-[#F6F4EE]/15 bg-[#0A2218] p-3.5 transition-colors hover:border-[#B8913E]"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-[#F3D999]">
              <span>{l.reflectorContract}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </div>
            <div className="mt-2 break-all font-mono-num text-[11px] text-[#F6F4EE]/80">
              {STELLAR_CONFIG.REFLECTOR_FIAT_CONTRACT}
            </div>
          </a>

          <div className="rounded-xl border border-[#F6F4EE]/15 bg-[#0A2218] p-3.5">
            <div className="text-xs font-semibold text-[#F3D999]">
              {l.rpcEndpoint}
            </div>
            <div className="mt-2 break-all font-mono-num text-[11px] text-[#F6F4EE]/80">
              {STELLAR_CONFIG.RPC_URL}
            </div>
          </div>

          <div className="rounded-xl border border-[#F6F4EE]/15 bg-[#0A2218] p-3.5">
            <div className="text-xs font-semibold text-[#F3D999]">
              {l.horizonEndpoint}
            </div>
            <div className="mt-2 break-all font-mono-num text-[11px] text-[#F6F4EE]/80">
              {STELLAR_CONFIG.HORIZON_URL}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
