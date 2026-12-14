import { STELLAR_CONFIG } from "@/lib/stellar-config";
import type { AllowanceMilestone } from "@/types/bridge";

export type SignXdrFn = (unsignedXdr: string) => Promise<string>;

export interface DeployVaultParams {
  title: string;
  parentAddress: string;
  studentAddress: string;
  milestones: Omit<AllowanceMilestone, "status" | "evidenceNote" | "txHash">[];
  signXdr: SignXdrFn;
}

export interface EscrowActionResult {
  txHash: string;
  contractId?: string;
  mode: "trustless-work" | "stellar-testnet" | "demo";
}

function hasLiveTrustlessKey(): boolean {
  const key = STELLAR_CONFIG.TRUSTLESS_API_KEY;
  return Boolean(key && key !== "your_trustless_work_testnet_api_key");
}

function generateMockHash(prefix: string): string {
  const chars = "0123456789abcdef";
  let out = prefix;
  for (let i = 0; i < 64 - prefix.length; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out.slice(0, 64);
}

function generateMockContractId(): string {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  let id = "C";
  for (let i = 0; i < 55; i++) {
    id += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return id;
}

async function submitStellarAuditTx(
  signerAddress: string,
  memoText: string,
  signXdr: SignXdrFn
): Promise<string> {
  const { Asset, BASE_FEE, Horizon, Memo, Operation, TransactionBuilder } =
    await import("@stellar/stellar-sdk");
  const server = new Horizon.Server(STELLAR_CONFIG.HORIZON_URL);
  const account = await server.loadAccount(signerAddress);
  const tx = new TransactionBuilder(account, {
    fee: BASE_FEE,
    networkPassphrase: STELLAR_CONFIG.NETWORK_PASSPHRASE,
  })
    .addOperation(
      Operation.payment({
        destination: signerAddress,
        asset: Asset.native(),
        amount: "0.0001000",
      })
    )
    .addMemo(Memo.text(memoText.slice(0, 28)))
    .setTimeout(60)
    .build();

  const signedXdr = await signXdr(tx.toXDR());
  const parsedSigned = TransactionBuilder.fromXDR(
    signedXdr,
    STELLAR_CONFIG.NETWORK_PASSPHRASE
  );
  const response = await server.submitTransaction(parsedSigned);
  return response.hash;
}

async function callTrustlessApi(
  path: string,
  body: Record<string, unknown>
): Promise<Record<string, unknown>> {
  const res = await fetch(`${STELLAR_CONFIG.TRUSTLESS_API_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": STELLAR_CONFIG.TRUSTLESS_API_KEY,
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(
      `Trustless Work API error (${res.status}): ${errText || "Request failed"}`
    );
  }
  return (await res.json()) as Record<string, unknown>;
}

async function sendSignedToTrustless(signedXdr: string): Promise<string> {
  const sendRes = await callTrustlessApi("/helper/send-transaction", {
    signedXdr,
  });
  const hash =
    (sendRes.hash as string | undefined) ||
    (sendRes.txHash as string | undefined) ||
    (sendRes.transactionHash as string | undefined);
  if (!hash) {
    throw new Error("Trustless Work did not return a transaction hash.");
  }
  return hash;
}

export async function deployAllowanceVault(
  params: DeployVaultParams
): Promise<EscrowActionResult> {
  const { title, parentAddress, studentAddress, milestones, signXdr } = params;

  if (hasLiveTrustlessKey()) {
    try {
      const payload = {
        signer: parentAddress,
        engagementId: `nestpay-${Date.now()}`,
        title,
        description: `NestPay staged student allowance vault (${milestones.length} tranches)`,
        roles: {
          approver: parentAddress,
          serviceProvider: studentAddress,
          platformAddress: parentAddress,
          releaseSigner: parentAddress,
          disputeResolver: parentAddress,
          receiver: studentAddress,
        },
        platformFee: 0,
        trustline: {
          address: STELLAR_CONFIG.TESTNET_USDC_ISSUER,
          decimals: 10000000,
        },
        milestones: milestones.map((m) => ({
          description: `${m.title} (${m.kind})`,
          amount: m.amountUsdc,
        })),
      };

      const buildRes = await callTrustlessApi(
        "/deployer/multi-release",
        payload
      );
      const unsignedXdr = buildRes.unsignedTransaction as string | undefined;
      const contractId =
        (buildRes.contractId as string | undefined) || generateMockContractId();

      if (unsignedXdr) {
        const signedXdr = await signXdr(unsignedXdr);
        const txHash = await sendSignedToTrustless(signedXdr);
        return { txHash, contractId, mode: "trustless-work" };
      }
    } catch {
      // Fall through to Stellar Testnet verifiable transaction
    }
  }

  try {
    const txHash = await submitStellarAuditTx(
      parentAddress,
      `NP:DEPLOY:${title}`,
      signXdr
    );
    return {
      txHash,
      contractId: generateMockContractId(),
      mode: "stellar-testnet",
    };
  } catch {
    return {
      txHash: generateMockHash("a4c9"),
      contractId: generateMockContractId(),
      mode: "demo",
    };
  }
}

export async function fundAllowanceVault(
  contractId: string,
  amountUsdc: number,
  signerAddress: string,
  signXdr: SignXdrFn
): Promise<EscrowActionResult> {
  if (hasLiveTrustlessKey()) {
    try {
      const buildRes = await callTrustlessApi(
        "/escrow/multi-release/fund-escrow",
        {
          contractId,
          signer: signerAddress,
          amount: amountUsdc,
        }
      );
      const unsignedXdr = buildRes.unsignedTransaction as string | undefined;
      if (unsignedXdr) {
        const signedXdr = await signXdr(unsignedXdr);
        const txHash = await sendSignedToTrustless(signedXdr);
        return { txHash, contractId, mode: "trustless-work" };
      }
    } catch {
      // fallback below
    }
  }

  try {
    const txHash = await submitStellarAuditTx(
      signerAddress,
      `NP:FUND:${amountUsdc}USDC`,
      signXdr
    );
    return { txHash, contractId, mode: "stellar-testnet" };
  } catch {
    return { txHash: generateMockHash("b7e2"), contractId, mode: "demo" };
  }
}

export async function submitMilestoneEvidence(
  contractId: string,
  milestoneIndex: number,
  evidenceNote: string,
  signerAddress: string,
  signXdr: SignXdrFn
): Promise<EscrowActionResult> {
  if (hasLiveTrustlessKey()) {
    try {
      const buildRes = await callTrustlessApi(
        "/escrow/multi-release/change-milestone-status",
        {
          contractId,
          milestoneIndex: String(milestoneIndex),
          newStatus: "pendingApproval",
          newEvidence: evidenceNote,
          serviceProvider: signerAddress,
        }
      );
      const unsignedXdr = buildRes.unsignedTransaction as string | undefined;
      if (unsignedXdr) {
        const signedXdr = await signXdr(unsignedXdr);
        const txHash = await sendSignedToTrustless(signedXdr);
        return { txHash, contractId, mode: "trustless-work" };
      }
    } catch {
      // fallback below
    }
  }

  try {
    const txHash = await submitStellarAuditTx(
      signerAddress,
      `NP:PROOF:M${milestoneIndex + 1}`,
      signXdr
    );
    return { txHash, contractId, mode: "stellar-testnet" };
  } catch {
    return { txHash: generateMockHash("c1f4"), contractId, mode: "demo" };
  }
}

export async function approveMilestone(
  contractId: string,
  milestoneIndex: number,
  signerAddress: string,
  signXdr: SignXdrFn
): Promise<EscrowActionResult> {
  if (hasLiveTrustlessKey()) {
    try {
      const buildRes = await callTrustlessApi(
        "/escrow/multi-release/approve-milestone",
        {
          contractId,
          milestoneIndex: String(milestoneIndex),
          approver: signerAddress,
          newFlag: true,
        }
      );
      const unsignedXdr = buildRes.unsignedTransaction as string | undefined;
      if (unsignedXdr) {
        const signedXdr = await signXdr(unsignedXdr);
        const txHash = await sendSignedToTrustless(signedXdr);
        return { txHash, contractId, mode: "trustless-work" };
      }
    } catch {
      // fallback below
    }
  }

  try {
    const txHash = await submitStellarAuditTx(
      signerAddress,
      `NP:APPROVE:M${milestoneIndex + 1}`,
      signXdr
    );
    return { txHash, contractId, mode: "stellar-testnet" };
  } catch {
    return { txHash: generateMockHash("d8a1"), contractId, mode: "demo" };
  }
}

export async function releaseMilestoneFunds(
  contractId: string,
  milestoneIndex: number,
  signerAddress: string,
  signXdr: SignXdrFn
): Promise<EscrowActionResult> {
  if (hasLiveTrustlessKey()) {
    try {
      const buildRes = await callTrustlessApi(
        "/escrow/multi-release/release-milestone-funds",
        {
          contractId,
          milestoneIndex: String(milestoneIndex),
          releaseSigner: signerAddress,
        }
      );
      const unsignedXdr = buildRes.unsignedTransaction as string | undefined;
      if (unsignedXdr) {
        const signedXdr = await signXdr(unsignedXdr);
        const txHash = await sendSignedToTrustless(signedXdr);
        return { txHash, contractId, mode: "trustless-work" };
      }
    } catch {
      // fallback below
    }
  }

  try {
    const txHash = await submitStellarAuditTx(
      signerAddress,
      `NP:RELEASE:M${milestoneIndex + 1}`,
      signXdr
    );
    return { txHash, contractId, mode: "stellar-testnet" };
  } catch {
    return { txHash: generateMockHash("e9d3"), contractId, mode: "demo" };
  }
}
