export type TransactionType = "income" | "expense" | "credit" | "saving";

export type TransactionStatus = "paid" | "pending" | "scheduled";

export type PaymentMethod = "pix" | "debit_card" | "credit_card";

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
  status: TransactionStatus;
  paymentMethod?: PaymentMethod;
  account?: string;
}

export interface Goal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  category: string;
}

export interface CreditCard {
  limit: number;
  used: number;
  dueDay: number;
}
