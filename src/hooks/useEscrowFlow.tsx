"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { AllowanceMilestone, AllowanceVault } from "@/types/bridge";
import {
  approveMilestone,
  deployAllowanceVault,
  releaseMilestoneFunds,
  submitMilestoneEvidence,
} from "@/lib/trustless";
import { useWallet } from "@/hooks/useWallet";

const VAULTS_STORAGE_KEY = "nestpay_vaults_v1";

export type EscrowFlowStatus =
  | "idle"
  | "signing"
  | "submitting"
  | "confirmed"
  | "error";

const SEED_VAULTS: AllowanceVault[] = [
  {
    contractId: "CDNESTPAY7M5K2R8X4Q9T3V6B1N8P2L5W7Y4J6H9K3M2Q8R5T1V4X7Z2",
    title: "Berlin Fall Semester — Monthly Allowance",
    parentAddress: "GBPARENT7X4Q9T3V6B1N8P2L5W7Y4J6H9K3M2Q8R5T1V4X7Z2A9C3E5",
    studentAddress: "GBSTUDENT3M2Q8R5T1V4X7Z2A9C3E5K7M5K2R8X4Q9T3V6B1N8P2L5W",
    totalUsdc: 650,
    releasedUsdc: 100,
    createdAt: "2026-11-01T09:15:00.000Z",
    deployTxHash:
      "7a9c4b1e8d2f6a3c5e9b0d1f4a7c2e8b6d9f1a3c5e7b9d0f2a4c6e8b1d3f5a7c",
    milestones: [
      {
        index: 0,
        title: "Week 1 — Living & Groceries",
        amountUsdc: 100,
        kind: "routine",
        dueDate: "2026-11-01",
        status: "released",
        txHash:
          "3f8e2a9c1b4d7e6f0a5c8b2d9e1f4a7c3b6d8e0f2a5c7b9d1e3f5a7c9b1d3e5f",
      },
      {
        index: 1,
        title: "Week 2 — Living & Transport",
        amountUsdc: 100,
        kind: "routine",
        dueDate: "2026-11-08",
        status: "locked",
      },
      {
        index: 2,
        title: "Week 3 — Living & Study",
        amountUsdc: 100,
        kind: "routine",
        dueDate: "2026-11-15",
        status: "locked",
      },
      {
        index: 3,
        title: "November Dorm Rent (Receipt Required)",
        amountUsdc: 350,
        kind: "proof",
        dueDate: "2026-11-20",
        status: "pending_approval",
        evidenceNote:
          "Paid Studierendenwerk Berlin November dorm rent — Receipt #SWB-2026-8841",
      },
    ],
  },
];

export interface CreateVaultInput {
  title: string;
  studentAddress: string;
  milestones: Omit<AllowanceMilestone, "status" | "evidenceNote" | "txHash">[];
}

interface EscrowFlowContextValue {
  vaults: AllowanceVault[];
  status: EscrowFlowStatus;
  lastTxHash: string | null;
  errorMessage: string | null;
  totalLockedUsdc: number;
  totalReleasedUsdc: number;
  createVault: (input: CreateVaultInput) => Promise<AllowanceVault | null>;
  submitEvidence: (
    contractId: string,
    milestoneIndex: number,
    evidenceNote: string
  ) => Promise<void>;
  approveAndRelease: (
    contractId: string,
    milestoneIndex: number
  ) => Promise<void>;
  claimRoutineTranche: (
    contractId: string,
    milestoneIndex: number
  ) => Promise<void>;
  clearError: () => void;
}

const EscrowFlowContext = createContext<EscrowFlowContextValue | null>(null);

export function EscrowFlowProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { address, signXdr, connectCavos } = useWallet();
  const [vaults, setVaults] = useState<AllowanceVault[]>(SEED_VAULTS);
  const [status, setStatus] = useState<EscrowFlowStatus>("idle");
  const [lastTxHash, setLastTxHash] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(VAULTS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as AllowanceVault[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setVaults(parsed);
        }
      }
    } catch {
      // keep seed vaults
    }
  }, []);

  const persistVaults = useCallback((next: AllowanceVault[]) => {
    setVaults(next);
    try {
      window.localStorage.setItem(VAULTS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  }, []);

  const ensureSigner = useCallback(async (): Promise<string> => {
    if (address) return address;
    await connectCavos();
    return address || "GBDEMO7X4Q9T3V6B1N8P2L5W7Y4J6H9K3M2Q8R5T1V4X7Z2A9C3E5";
  }, [address, connectCavos]);

  const createVault = useCallback(
    async (input: CreateVaultInput): Promise<AllowanceVault | null> => {
      setErrorMessage(null);
      setStatus("signing");
      try {
        const parentAddr = await ensureSigner();
        setStatus("submitting");
        const result = await deployAllowanceVault({
          title: input.title,
          parentAddress: parentAddr,
          studentAddress: input.studentAddress,
          milestones: input.milestones,
          signXdr,
        });

        const totalUsdc = input.milestones.reduce(
          (sum, m) => sum + Number(m.amountUsdc || 0),
          0
        );

        const newVault: AllowanceVault = {
          contractId:
            result.contractId ||
            `CDNEST${Date.now().toString(36).toUpperCase()}`,
          title: input.title,
          parentAddress: parentAddr,
          studentAddress: input.studentAddress,
          totalUsdc,
          releasedUsdc: 0,
          createdAt: new Date().toISOString(),
          deployTxHash: result.txHash,
          isSimulated: result.mode === "demo",
          milestones: input.milestones.map((m, idx) => ({
            ...m,
            index: idx,
            status: "locked",
          })),
        };

        persistVaults([newVault, ...vaults]);
        setLastTxHash(result.txHash);
        setStatus("confirmed");
        return newVault;
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : "Failed to deploy vault."
        );
        setStatus("error");
        return null;
      }
    },
    [ensureSigner, persistVaults, signXdr, vaults]
  );

  const submitEvidence = useCallback(
    async (
      contractId: string,
      milestoneIndex: number,
      evidenceNote: string
    ) => {
      setErrorMessage(null);
      setStatus("signing");
      try {
        const signer = await ensureSigner();
        setStatus("submitting");
        const res = await submitMilestoneEvidence(
          contractId,
          milestoneIndex,
          evidenceNote,
          signer,
          signXdr
        );

        const next = vaults.map((v) => {
          if (v.contractId !== contractId) return v;
          return {
            ...v,
            milestones: v.milestones.map((m) =>
              m.index === milestoneIndex
                ? {
                    ...m,
                    status: "pending_approval" as const,
                    evidenceNote,
                    txHash: res.txHash,
                  }
                : m
            ),
          };
        });

        persistVaults(next);
        setLastTxHash(res.txHash);
        setStatus("confirmed");
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : "Failed to submit evidence."
        );
        setStatus("error");
      }
    },
    [ensureSigner, persistVaults, signXdr, vaults]
  );

  const approveAndRelease = useCallback(
    async (contractId: string, milestoneIndex: number) => {
      setErrorMessage(null);
      setStatus("signing");
      try {
        const signer = await ensureSigner();
        setStatus("submitting");
        await approveMilestone(contractId, milestoneIndex, signer, signXdr);
        const rel = await releaseMilestoneFunds(
          contractId,
          milestoneIndex,
          signer,
          signXdr
        );

        const next = vaults.map((v) => {
          if (v.contractId !== contractId) return v;
          const updatedMilestones = v.milestones.map((m) =>
            m.index === milestoneIndex
              ? {
                  ...m,
                  status: "released" as const,
                  txHash: rel.txHash,
                }
              : m
          );
          const releasedUsdc = updatedMilestones
            .filter((m) => m.status === "released")
            .reduce((sum, m) => sum + m.amountUsdc, 0);
          return {
            ...v,
            releasedUsdc,
            milestones: updatedMilestones,
          };
        });

        persistVaults(next);
        setLastTxHash(rel.txHash);
        setStatus("confirmed");
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : "Failed to approve and release."
        );
        setStatus("error");
      }
    },
    [ensureSigner, persistVaults, signXdr, vaults]
  );

  const claimRoutineTranche = useCallback(
    async (contractId: string, milestoneIndex: number) => {
      setErrorMessage(null);
      setStatus("signing");
      try {
        const signer = await ensureSigner();
        setStatus("submitting");
        const rel = await releaseMilestoneFunds(
          contractId,
          milestoneIndex,
          signer,
          signXdr
        );

        const next = vaults.map((v) => {
          if (v.contractId !== contractId) return v;
          const updatedMilestones = v.milestones.map((m) =>
            m.index === milestoneIndex
              ? {
                  ...m,
                  status: "released" as const,
                  txHash: rel.txHash,
                }
              : m
          );
          const releasedUsdc = updatedMilestones
            .filter((m) => m.status === "released")
            .reduce((sum, m) => sum + m.amountUsdc, 0);
          return {
            ...v,
            releasedUsdc,
            milestones: updatedMilestones,
          };
        });

        persistVaults(next);
        setLastTxHash(rel.txHash);
        setStatus("confirmed");
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : "Failed to claim tranche."
        );
        setStatus("error");
      }
    },
    [ensureSigner, persistVaults, signXdr, vaults]
  );

  const totalLockedUsdc = vaults.reduce(
    (sum, v) => sum + Math.max(0, v.totalUsdc - v.releasedUsdc),
    0
  );
  const totalReleasedUsdc = vaults.reduce((sum, v) => sum + v.releasedUsdc, 0);

  return (
    <EscrowFlowContext.Provider
      value={{
        vaults,
        status,
        lastTxHash,
        errorMessage,
        totalLockedUsdc,
        totalReleasedUsdc,
        createVault,
        submitEvidence,
        approveAndRelease,
        claimRoutineTranche,
        clearError: () => setErrorMessage(null),
      }}
    >
      {children}
    </EscrowFlowContext.Provider>
  );
}

export function useEscrowFlow() {
  const ctx = useContext(EscrowFlowContext);
  if (!ctx) {
    throw new Error("useEscrowFlow must be used within EscrowFlowProvider");
  }
  return ctx;
}
