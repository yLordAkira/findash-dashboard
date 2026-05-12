import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CreditCard, Goal, Transaction } from "../types/finance";
import { getCurrentMonthKey, getCurrentMonthStartKey, getDateKey } from "../utils/format";
import { isCreditCardBillPayment, isCreditCardCharge, normalizeText } from "../utils/finance";

type Theme = "dark" | "light";

interface FinanceState {
  theme: Theme;
  selectedMonth: string;
  selectedFromDate: string;
  selectedToDate: string;
  selectedCategory: string;
  selectedType: string;
  searchQuery: string;
  baseBalance: number;
  transactions: Transaction[];
  goals: Goal[];
  creditCard: CreditCard;
  toggleTheme: () => void;
  setSelectedMonth: (month: string) => void;
  setSelectedFromDate: (date: string) => void;
  setSelectedToDate: (date: string) => void;
  setSelectedCategory: (category: string) => void;
  setSelectedType: (type: string) => void;
  setSearchQuery: (query: string) => void;
  setBaseBalance: (balance: number) => void;
  addTransaction: (transaction: Omit<Transaction, "id">) => void;
  deleteTransaction: (transactionId: string) => void;
  addGoal: (goal: Omit<Goal, "id">) => void;
  deleteGoal: (goalId: string) => void;
  updateCreditCardSettings: (settings: { limit: number; dueDay: number }) => void;
}

const initialCreditCard: CreditCard = {
  limit: 0,
  used: 0,
  dueDay: 10
};

function syncCreditCard(creditCard: CreditCard, transaction: Omit<Transaction, "id">): CreditCard {
  if (!isCreditCardCharge(transaction) && !isCreditCardBillPayment(transaction)) {
    return creditCard;
  }

  const used = isCreditCardBillPayment(transaction)
    ? Math.max(0, creditCard.used - transaction.amount)
    : creditCard.used + transaction.amount;

  return {
    ...creditCard,
    used
  };
}

function revertCreditCard(creditCard: CreditCard, transaction: Transaction): CreditCard {
  if (!isCreditCardCharge(transaction) && !isCreditCardBillPayment(transaction)) {
    return creditCard;
  }

  const used = isCreditCardBillPayment(transaction)
    ? creditCard.used + transaction.amount
    : Math.max(0, creditCard.used - transaction.amount);

  return {
    ...creditCard,
    used
  };
}

function syncGoals(goals: Goal[], transaction: Omit<Transaction, "id">): Goal[] {
  if (transaction.type !== "saving" || goals.length === 0) return goals;

  const normalizedCategory = normalizeText(transaction.category);
  const normalizedTitle = normalizeText(transaction.title);
  const targetIndex = goals.findIndex((goal) => {
    const normalizedGoalCategory = normalizeText(goal.category);
    const normalizedGoalTitle = normalizeText(goal.title);

    return (
      normalizedGoalTitle === normalizedCategory ||
      normalizedTitle.includes(normalizedGoalTitle) ||
      normalizedGoalCategory === normalizedCategory ||
      normalizedGoalTitle.includes(normalizedCategory) ||
      normalizedCategory.includes(normalizedGoalCategory)
    );
  });
  const fallbackIndex = targetIndex >= 0 ? targetIndex : 0;

  return goals.map((goal, index) =>
    index === fallbackIndex
      ? {
          ...goal,
          currentAmount: goal.currentAmount + transaction.amount
        }
      : goal
  );
}

function revertGoals(goals: Goal[], transaction: Transaction): Goal[] {
  if (transaction.type !== "saving" || goals.length === 0) return goals;

  const normalizedCategory = normalizeText(transaction.category);
  const normalizedTitle = normalizeText(transaction.title);
  const targetIndex = goals.findIndex((goal) => {
    const normalizedGoalCategory = normalizeText(goal.category);
    const normalizedGoalTitle = normalizeText(goal.title);

    return (
      normalizedGoalTitle === normalizedCategory ||
      normalizedTitle.includes(normalizedGoalTitle) ||
      normalizedGoalCategory === normalizedCategory ||
      normalizedGoalTitle.includes(normalizedCategory) ||
      normalizedCategory.includes(normalizedGoalCategory)
    );
  });
  const fallbackIndex = targetIndex >= 0 ? targetIndex : 0;

  return goals.map((goal, index) =>
    index === fallbackIndex
      ? {
          ...goal,
          currentAmount: Math.max(0, goal.currentAmount - transaction.amount)
        }
      : goal
  );
}

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set) => ({
      theme: "dark",
      selectedMonth: getCurrentMonthKey(),
      selectedFromDate: getCurrentMonthStartKey(),
      selectedToDate: getDateKey(),
      selectedCategory: "Todas",
      selectedType: "Todos",
      searchQuery: "",
      baseBalance: 0,
      transactions: [],
      goals: [],
      creditCard: initialCreditCard,
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === "dark" ? "light" : "dark"
        })),
      setSelectedMonth: (month) => set({ selectedMonth: month }),
      setSelectedFromDate: (date) =>
        set((state) => {
          if (!date) return {};

          return {
            selectedFromDate: date,
            selectedToDate: date > state.selectedToDate ? date : state.selectedToDate
          };
        }),
      setSelectedToDate: (date) =>
        set((state) => {
          if (!date) return {};

          return {
            selectedFromDate: date < state.selectedFromDate ? date : state.selectedFromDate,
            selectedToDate: date
          };
        }),
      setSelectedCategory: (category) => set({ selectedCategory: category }),
      setSelectedType: (type) => set({ selectedType: type }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      setBaseBalance: (balance) => set({ baseBalance: balance }),
      addTransaction: (transaction) =>
        set((state) => ({
          transactions: [
            {
              ...transaction,
              id: crypto.randomUUID()
            },
            ...state.transactions
          ],
          goals: syncGoals(state.goals, transaction),
          creditCard: syncCreditCard(state.creditCard, transaction)
        })),
      deleteTransaction: (transactionId) =>
        set((state) => {
          const transaction = state.transactions.find((item) => item.id === transactionId);

          if (!transaction) return {};

          return {
            transactions: state.transactions.filter((item) => item.id !== transactionId),
            goals: revertGoals(state.goals, transaction),
            creditCard: revertCreditCard(state.creditCard, transaction)
          };
        }),
      addGoal: (goal) =>
        set((state) => ({
          goals: [
            {
              ...goal,
              id: crypto.randomUUID()
            },
            ...state.goals
          ]
        })),
      deleteGoal: (goalId) =>
        set((state) => ({
          goals: state.goals.filter((goal) => goal.id !== goalId)
        })),
      updateCreditCardSettings: ({ limit, dueDay }) =>
        set((state) => {
          const normalizedLimit = Math.max(0, limit);
          const normalizedDueDay = Math.min(31, Math.max(1, Math.round(dueDay)));

          return {
            creditCard: {
              ...state.creditCard,
              limit: normalizedLimit,
              dueDay: normalizedDueDay
            }
          };
        })
    }),
    {
      name: "findash-clean-store-v1",
      partialize: (state) => ({
        theme: state.theme,
        baseBalance: state.baseBalance,
        transactions: state.transactions,
        goals: state.goals,
        creditCard: state.creditCard
      })
    }
  )
);
