import type { TransactionType } from "../types/finance";
import { CREDIT_CARD_BILL_CATEGORY } from "../utils/finance";

export const incomeCategories = ["Trabalho", "Freelance", "Outros"] as const;

export const expenseCategories = [
  "Alimentação",
  "Moradia",
  "Casa",
  "Comunicação",
  "Saúde",
  "Transporte",
  "Educação",
  "Lazer",
  "Outros"
] as const;

export const expenseFormCategories = [...expenseCategories, CREDIT_CARD_BILL_CATEGORY] as const;
export const savingCategories = ["Segurança", "Tecnologia", "Lazer", "Economia"] as const;

export const transactionCategoriesByType: Record<TransactionType, readonly string[]> = {
  income: incomeCategories,
  expense: expenseCategories,
  credit: expenseCategories,
  saving: savingCategories
};

export const dashboardCategoriesByOperation: Partial<Record<TransactionType, readonly string[]>> = {
  income: incomeCategories,
  expense: expenseFormCategories,
  credit: expenseCategories,
  saving: savingCategories
};

function uniqueCategories(categories: readonly string[]): string[] {
  return Array.from(new Set(categories.filter(Boolean)));
}

export function getDashboardCategoryOptions(operation: string, existingCategories: readonly string[] = []): string[] {
  if (operation === "Todos") return ["Todas"];

  const configuredCategories = dashboardCategoriesByOperation[operation as TransactionType] ?? [];

  return ["Todas", ...uniqueCategories([...configuredCategories, ...existingCategories])];
}
