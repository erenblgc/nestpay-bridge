export type CurrencyCode = "TRY" | "EUR" | "CLP" | "USD";

export type MilestoneKind = "routine" | "proof";

export type MilestoneStatus =
  | "locked"
  | "pending_approval"
  | "approved"
  | "released";

export interface AllowanceMilestone {
  index: number;
  title: string;
  amountUsdc: number;
  kind: MilestoneKind;
  dueDate: string;
  status: MilestoneStatus;
  evidenceNote?: string;
  txHash?: string;
}

export interface AllowanceVault {
  contractId: string;
  title: string;
  parentAddress: string;
  studentAddress: string;
  totalUsdc: number;
  releasedUsdc: number;
  createdAt: string;
  deployTxHash: string;
  milestones: AllowanceMilestone[];
  isSimulated?: boolean;
}

export interface RateHistoryPoint {
  time: string;
  TRY: number;
  EUR: number;
  CLP: number;
}

export interface RateSnapshot {
  base: "USD";
  rates: Record<CurrencyCode, number>;
  updatedAt: string;
  source: "reflector-testnet" | "fallback";
  history: RateHistoryPoint[];
}

export type ExpenseCategory =
  | "rent"
  | "food"
  | "transport"
  | "books"
  | "savings"
  | "other";

export interface StudentExpense {
  id: string;
  title: string;
  amountUsdc: number;
  category: ExpenseCategory;
  date: string;
  note?: string;
}

export interface StudentDebt {
  id: string;
  creditorName: string;
  creditorAddress?: string;
  title: string;
  amountUsdc: number;
  dueDate: string;
  recurring: boolean;
  paid: boolean;
  paidTxHash?: string;
}

export type CategoryBudgets = Record<ExpenseCategory, number>;

export type Locale = "en" | "tr";
