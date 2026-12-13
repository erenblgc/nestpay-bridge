"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  CategoryBudgets,
  ExpenseCategory,
  StudentDebt,
  StudentExpense,
} from "@/types/bridge";

const EXPENSES_KEY = "nestpay_student_expenses_v1";
const DEBTS_KEY = "nestpay_student_debts_v1";
const BUDGETS_KEY = "nestpay_student_budgets_v1";

export const DEFAULT_CATEGORY_BUDGETS: CategoryBudgets = {
  rent: 350,
  food: 160,
  transport: 55,
  books: 50,
  savings: 60,
  other: 40,
};

const SEED_EXPENSES: StudentExpense[] = [
  {
    id: "exp-1",
    title: "Studierendenwerk Dorm Deposit Top-Up",
    amountUsdc: 35,
    category: "rent",
    date: "2026-11-02",
    note: "Monthly facility fee",
  },
  {
    id: "exp-2",
    title: "Aldi & Rewe Weekly Groceries",
    amountUsdc: 28.5,
    category: "food",
    date: "2026-11-04",
    note: "Produce, pasta, coffee",
  },
  {
    id: "exp-3",
    title: "Deutschlandticket Student Transit Pass",
    amountUsdc: 29,
    category: "transport",
    date: "2026-11-05",
  },
  {
    id: "exp-4",
    title: "Distributed Systems Textbook (2nd Hand)",
    amountUsdc: 18,
    category: "books",
    date: "2026-11-07",
  },
];

const SEED_DEBTS: StudentDebt[] = [
  {
    id: "debt-1",
    creditorName: "Lukas (Roommate)",
    creditorAddress: "GAIH3ULLFQ4DGSECF2AR555KZ4KNDGEKN4AFI4SU2M7B43MGK3QJZNSR",
    title: "November Electricity & Fiber Internet Split",
    amountUsdc: 24,
    dueDate: "2026-11-18",
    recurring: true,
    paid: false,
  },
  {
    id: "debt-2",
    creditorName: "FitX Campus Gym",
    title: "Monthly Student Membership",
    amountUsdc: 22,
    dueDate: "2026-11-25",
    recurring: true,
    paid: false,
  },
  {
    id: "debt-3",
    creditorName: "Mina (Lab Partner)",
    creditorAddress: "GAIH3ULLFQ4DGSECF2AR555KZ4KNDGEKN4AFI4SU2M7B43MGK3QJZNSR",
    title: "Shared Lab Printing & Coffee",
    amountUsdc: 11.5,
    dueDate: "2026-11-14",
    recurring: false,
    paid: false,
  },
];

export function useStudentStore() {
  const [expenses, setExpenses] = useState<StudentExpense[]>(SEED_EXPENSES);
  const [debts, setDebts] = useState<StudentDebt[]>(SEED_DEBTS);
  const [budgets, setBudgets] = useState<CategoryBudgets>(
    DEFAULT_CATEGORY_BUDGETS
  );

  useEffect(() => {
    try {
      const savedExp = window.localStorage.getItem(EXPENSES_KEY);
      if (savedExp) {
        const parsed = JSON.parse(savedExp) as StudentExpense[];
        if (Array.isArray(parsed)) setExpenses(parsed);
      }
      const savedDebts = window.localStorage.getItem(DEBTS_KEY);
      if (savedDebts) {
        const parsed = JSON.parse(savedDebts) as StudentDebt[];
        if (Array.isArray(parsed)) setDebts(parsed);
      }
      const savedBudgets = window.localStorage.getItem(BUDGETS_KEY);
      if (savedBudgets) {
        const parsed = JSON.parse(savedBudgets) as CategoryBudgets;
        if (parsed && typeof parsed === "object") setBudgets(parsed);
      }
    } catch {
      // keep seeds
    }
  }, []);

  const addExpense = useCallback(
    (input: Omit<StudentExpense, "id">) => {
      const item: StudentExpense = {
        ...input,
        id: `exp-${Date.now()}`,
      };
      setExpenses((prev) => {
        const next = [item, ...prev];
        try {
          window.localStorage.setItem(EXPENSES_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    []
  );

  const deleteExpense = useCallback((id: string) => {
    setExpenses((prev) => {
      const next = prev.filter((e) => e.id !== id);
      try {
        window.localStorage.setItem(EXPENSES_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const updateBudgetLimit = useCallback(
    (category: ExpenseCategory, limitUsdc: number) => {
      setBudgets((prev) => {
        const next = { ...prev, [category]: Math.max(0, limitUsdc) };
        try {
          window.localStorage.setItem(BUDGETS_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    []
  );

  const addDebt = useCallback(
    (input: Omit<StudentDebt, "id" | "paid" | "paidTxHash">) => {
      const item: StudentDebt = {
        ...input,
        id: `debt-${Date.now()}`,
        paid: false,
      };
      setDebts((prev) => {
        const next = [item, ...prev];
        try {
          window.localStorage.setItem(DEBTS_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    []
  );

  const markDebtPaid = useCallback((id: string, paidTxHash?: string) => {
    setDebts((prev) => {
      const next = prev.map((d) =>
        d.id === id ? { ...d, paid: true, paidTxHash: paidTxHash ?? d.paidTxHash } : d
      );
      try {
        window.localStorage.setItem(DEBTS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const deleteDebt = useCallback((id: string) => {
    setDebts((prev) => {
      const next = prev.filter((d) => d.id !== id);
      try {
        window.localStorage.setItem(DEBTS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  return {
    expenses,
    debts,
    budgets,
    addExpense,
    deleteExpense,
    updateBudgetLimit,
    addDebt,
    markDebtPaid,
    deleteDebt,
  };
}
