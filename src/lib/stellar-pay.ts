import { STELLAR_CONFIG } from "@/lib/stellar-config";
import type { SignXdrFn } from "@/lib/trustless";

export interface StellarPayParams {
  from: string;
  to: string;
  amount: number;
  memo?: string;
  signXdr: SignXdrFn;
}

export interface StellarPayResult {
  txHash: string;
  assetCode: "USDC" | "XLM";
}

export async function sendStellarPayment({
  from,
  to,
  amount,
  memo,
  signXdr,
}: StellarPayParams): Promise<StellarPayResult> {
  const {
    Asset,
    BASE_FEE,
    Horizon,
    Memo,
    Operation,
    StrKey,
    TransactionBuilder,
  } = await import("@stellar/stellar-sdk");

  if (!StrKey.isValidEd25519PublicKey(to)) {
    throw new Error("Invalid recipient Stellar public key (must start with G...).");
  }
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error("Payment amount must be greater than zero.");
  }

  const server = new Horizon.Server(STELLAR_CONFIG.HORIZON_URL);
  const sourceAccount = await server.loadAccount(from);

  // Check if both sender and recipient hold a Testnet USDC trustline
  let asset = Asset.native();
  let assetCode: "USDC" | "XLM" = "XLM";

  try {
    const senderHasUsdc = sourceAccount.balances.some(
      (b) =>
        b.asset_type !== "native" &&
        "asset_code" in b &&
        b.asset_code === "USDC" &&
        Number(b.balance) >= amount
    );
    if (senderHasUsdc) {
      const destAccount = await server.loadAccount(to);
      const destHasUsdc = destAccount.balances.some(
        (b) =>
          b.asset_type !== "native" &&
          "asset_code" in b &&
          b.asset_code === "USDC"
      );
      if (destHasUsdc) {
        asset = new Asset("USDC", STELLAR_CONFIG.TESTNET_USDC_ISSUER);
        assetCode = "USDC";
      }
    }
  } catch {
    // Fallback cleanly to Testnet XLM payment
  }

  const builder = new TransactionBuilder(sourceAccount, {
    fee: BASE_FEE,
    networkPassphrase: STELLAR_CONFIG.NETWORK_PASSPHRASE,
  }).addOperation(
    Operation.payment({
      destination: to,
      asset,
      amount: amount.toFixed(7),
    })
  );

  if (memo && memo.trim()) {
    builder.addMemo(Memo.text(memo.trim().slice(0, 28)));
  }

  const tx = builder.setTimeout(60).build();
  const signedXdr = await signXdr(tx.toXDR());
  const signedTx = TransactionBuilder.fromXDR(
    signedXdr,
    STELLAR_CONFIG.NETWORK_PASSPHRASE
  );

  const submitted = await server.submitTransaction(signedTx);
  return {
    txHash: submitted.hash,
    assetCode,
  };
}
