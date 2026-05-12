import type { Goal, PaymentMethod, Transaction } from "../types/finance";
import { formatMonthLabel, getCurrentMonthKey, getDateKey, getMonthKey } from "./format";

export const CREDIT_CARD_BILL_CATEGORY = "Fatura do cartão";

type CreditCardFlowTransaction = Pick<Transaction, "type" | "category" | "amount"> & {
  paymentMethod?: PaymentMethod;
};

const transactionTypeLabels: Record<Transaction["type"], string> = {
  income: "receita entrada",
  expense: "despesa saida",
  credit: "cartao credito fatura",
  saving: "economia reserva poupanca"
};

const transactionStatusLabels: Record<Transaction["status"], string> = {
  paid: "pago quitado",
  pending: "pendente aberto",
  scheduled: "agendado programado"
};

const paymentMethodLabels: Record<PaymentMethod, string> = {
  pix: "Pix",
  debit_card: "Cartão de débito",
  credit_card: "Cartão de crédito"
};

export function getTransactionPaymentMethod(transaction: Transaction): PaymentMethod | undefined {
  if (transaction.paymentMethod) return transaction.paymentMethod;
  if (transaction.type === "credit") return "credit_card";

  return undefined;
}

export function getPaymentMethodLabel(paymentMethod?: PaymentMethod): string | undefined {
  return paymentMethod ? paymentMethodLabels[paymentMethod] : undefined;
}

export function isCreditCardCharge(transaction: Pick<Transaction, "type"> & { paymentMethod?: PaymentMethod }): boolean {
  return transaction.type === "credit" || transaction.paymentMethod === "credit_card";
}

export function isCreditCardBillPayment(
  transaction: Pick<Transaction, "type" | "category">
): boolean {
  return transaction.type === "expense" && transaction.category === CREDIT_CARD_BILL_CATEGORY;
}

export function getCreditCardDebtDelta(transaction: CreditCardFlowTransaction): number {
  if (isCreditCardBillPayment(transaction)) return -transaction.amount;
  if (isCreditCardCharge(transaction)) return transaction.amount;

  return 0;
}

export function getCreditCardSpendingAmount(transaction: CreditCardFlowTransaction): number {
  if (isCreditCardBillPayment(transaction)) return 0;
  if (isCreditCardCharge(transaction)) return transaction.amount;

  return 0;
}

function addMonths(monthKey: string, offset: number): string {
  const [year, month] = monthKey.split("-").map(Number);
  const date = new Date(year, month - 1 + offset, 1);
  const nextYear = date.getFullYear();
  const nextMonth = String(date.getMonth() + 1).padStart(2, "0");

  return `${nextYear}-${nextMonth}`;
}

export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function sumByType(transactions: Transaction[], types: Transaction["type"][]): number {
  return transactions
    .filter((transaction) => types.includes(transaction.type))
    .reduce((total, transaction) => total + transaction.amount, 0);
}

export function getTotalIncome(transactions: Transaction[]): number {
  return sumByType(transactions, ["income"]);
}

export function getTotalOutflow(transactions: Transaction[]): number {
  return sumByType(transactions, ["expense", "credit", "saving"]);
}

export function getTotalExpenses(transactions: Transaction[]): number {
  return sumByType(transactions, ["expense", "credit"]);
}

export function getCurrentBalance(transactions: Transaction[], baseBalance = 0): number {
  return baseBalance + getTotalIncome(transactions) - getTotalOutflow(transactions);
}

export function getMonthlySpending(transactions: Transaction[], monthKey: string): number {
  return transactions
    .filter((transaction) => getMonthKey(transaction.date) === monthKey)
    .filter((transaction) => transaction.type === "expense" || transaction.type === "credit")
    .reduce((total, transaction) => total + transaction.amount, 0);
}

export function getGoalProgress(goal: Goal): number {
  if (goal.targetAmount <= 0) return 0;

  return Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
}

export function filterTransactions(
  transactions: Transaction[],
  filters: {
    month?: string;
    fromDate?: string;
    toDate?: string;
    category?: string;
    type?: string;
    query?: string;
  }
): Transaction[] {
  const normalizedQuery = normalizeText(filters.query ?? "");

  return transactions.filter((transaction) => {
    const matchesMonth = !filters.month || getMonthKey(transaction.date) === filters.month;
    const matchesStart = !filters.fromDate || transaction.date >= filters.fromDate;
    const matchesEnd = !filters.toDate || transaction.date <= filters.toDate;
    const matchesCategory =
      !filters.category || filters.category === "Todas" || transaction.category === filters.category;
    const matchesType = !filters.type || filters.type === "Todos" || transaction.type === filters.type;
    const searchableText = normalizeText(
      [
        transaction.title,
        transaction.category,
        transaction.account,
        getPaymentMethodLabel(getTransactionPaymentMethod(transaction)),
        transactionTypeLabels[transaction.type],
        transactionStatusLabels[transaction.status]
      ]
        .filter(Boolean)
        .join(" ")
    );
    const matchesQuery = !normalizedQuery || searchableText.includes(normalizedQuery);

    return matchesMonth && matchesStart && matchesEnd && matchesCategory && matchesType && matchesQuery;
  });
}

export function filterTransactionsByDateRange(
  transactions: Transaction[],
  filters: {
    fromDate?: string;
    toDate?: string;
    query?: string;
    paymentMethod?: PaymentMethod;
  }
): Transaction[] {
  const normalizedQuery = normalizeText(filters.query ?? "");

  return transactions.filter((transaction) => {
    const matchesStart = !filters.fromDate || transaction.date >= filters.fromDate;
    const matchesEnd = !filters.toDate || transaction.date <= filters.toDate;
    const matchesPaymentMethod =
      !filters.paymentMethod || getTransactionPaymentMethod(transaction) === filters.paymentMethod;
    const searchableText = normalizeText(
      [
        transaction.title,
        transaction.category,
        transaction.account,
        getPaymentMethodLabel(getTransactionPaymentMethod(transaction)),
        transactionTypeLabels[transaction.type],
        transactionStatusLabels[transaction.status]
      ]
        .filter(Boolean)
        .join(" ")
    );
    const matchesQuery = !normalizedQuery || searchableText.includes(normalizedQuery);

    return matchesStart && matchesEnd && matchesPaymentMethod && matchesQuery;
  });
}

export function getEarliestTransactionDate(transactions: Transaction[], fallback = getDateKey()): string {
  if (transactions.length === 0) return fallback;

  return transactions.reduce(
    (earliestDate, transaction) => (transaction.date < earliestDate ? transaction.date : earliestDate),
    transactions[0].date
  );
}

export function sortTransactionsByDate(transactions: Transaction[]): Transaction[] {
  return [...transactions].sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

export function buildMonthlySeries(
  transactions: Transaction[],
  referenceMonth = getCurrentMonthKey(),
  monthCount = 6
) {
  const monthKeys = Array.from({ length: monthCount }, (_, index) =>
    addMonths(referenceMonth, index - monthCount + 1)
  );
  let accumulatedSavings = transactions
    .filter((transaction) => transaction.type === "saving" && getMonthKey(transaction.date) < monthKeys[0])
    .reduce((total, transaction) => total + transaction.amount, 0);

  return monthKeys.map((monthKey) => {
    const monthTransactions = transactions.filter((transaction) => getMonthKey(transaction.date) === monthKey);
    const savings = sumByType(monthTransactions, ["saving"]);
    const outflow = getTotalOutflow(monthTransactions);
    accumulatedSavings += savings;

    return {
      month: formatMonthLabel(monthKey),
      monthKey,
      receitas: getTotalIncome(monthTransactions),
      despesas: getTotalExpenses(monthTransactions),
      saidas: outflow,
      saldo: getCurrentBalance(monthTransactions),
      economiaMensal: savings,
      economia: accumulatedSavings,
      cartao: sumByType(monthTransactions, ["credit"])
    };
  });
}

export function getExpensesByCategory(transactions: Transaction[], monthKey?: string) {
  const totals = new Map<string, number>();

  transactions
    .filter((transaction) => transaction.type === "expense" || transaction.type === "credit")
    .filter((transaction) => !monthKey || getMonthKey(transaction.date) === monthKey)
    .forEach((transaction) => {
      totals.set(transaction.category, (totals.get(transaction.category) ?? 0) + transaction.amount);
    });

  return Array.from(totals, ([name, value]) => ({ name, value }))
    .filter((item) => item.value > 0)
    .sort((a, b) => b.value - a.value);
}

export function getCreditCardSeries(transactions: Transaction[], monthKey: string) {
  const weeks = Array.from({ length: 5 }, (_, index) => ({
    week: `Sem ${index + 1}`,
    valor: 0
  }));

  transactions
    .filter((transaction) => isCreditCardCharge(transaction))
    .filter((transaction) => getMonthKey(transaction.date) === monthKey)
    .forEach((transaction) => {
      const day = Number(transaction.date.slice(8, 10));
      const weekIndex = Math.min(4, Math.floor((day - 1) / 7));
      weeks[weekIndex].valor += getCreditCardSpendingAmount(transaction);
    });

  return weeks;
}

function parseDateKey(date: string): Date {
  return new Date(`${date}T12:00:00`);
}

function addDays(date: string, amount: number): string {
  const nextDate = parseDateKey(date);
  nextDate.setDate(nextDate.getDate() + amount);

  return nextDate.toISOString().slice(0, 10);
}

function getDayDistance(fromDate: string, toDate: string): number {
  const millisecondsPerDay = 24 * 60 * 60 * 1000;

  return Math.round((parseDateKey(toDate).getTime() - parseDateKey(fromDate).getTime()) / millisecondsPerDay) + 1;
}

function getDayLabel(date: string): string {
  return `${date.slice(8, 10)}/${date.slice(5, 7)}`;
}

function getYearKey(date: string): string {
  return date.slice(0, 4);
}

function getTransactionRangeTotal(
  transactions: Transaction[],
  fromDate: string,
  toDate: string,
  types: Transaction["type"][]
): number {
  const total = transactions
    .filter((transaction) => types.includes(transaction.type))
    .filter((transaction) => transaction.date >= fromDate && transaction.date <= toDate)
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  return Math.max(0, Number(total.toFixed(2)));
}

export function getRevenueSeriesByDateRange(transactions: Transaction[], fromDate: string, toDate: string) {
  const startDate = fromDate <= toDate ? fromDate : toDate;
  const endDate = fromDate <= toDate ? toDate : fromDate;
  const dayCount = getDayDistance(startDate, endDate);

  if (dayCount <= 14) {
    return Array.from({ length: dayCount }, (_, index) => {
      const date = addDays(startDate, index);

      return {
        month: getDayLabel(date),
        receitas: getTransactionRangeTotal(transactions, date, date, ["income"])
      };
    });
  }

  if (dayCount <= 62) {
    const series: Array<{ month: string; receitas: number }> = [];
    let cursor = startDate;
    let weekIndex = 1;

    while (cursor <= endDate) {
      const rangeEnd = addDays(cursor, 6);
      const bucketEnd = rangeEnd <= endDate ? rangeEnd : endDate;

      series.push({
        month: `Sem ${weekIndex}`,
        receitas: getTransactionRangeTotal(transactions, cursor, bucketEnd, ["income"])
      });

      cursor = addDays(bucketEnd, 1);
      weekIndex += 1;
    }

    return series;
  }

  if (dayCount > 365) {
    const series: Array<{ month: string; receitas: number }> = [];
    const startYear = Number(getYearKey(startDate));
    const endYear = Number(getYearKey(endDate));

    for (let year = startYear; year <= endYear; year += 1) {
      const yearKey = String(year);
      const yearStart = year === startYear ? startDate : `${yearKey}-01-01`;
      const yearEnd = year === endYear ? endDate : `${yearKey}-12-31`;

      series.push({
        month: yearKey,
        receitas: getTransactionRangeTotal(transactions, yearStart, yearEnd, ["income"])
      });
    }

    return series;
  }

  const series: Array<{ month: string; receitas: number }> = [];
  let cursorMonth = getMonthKey(startDate);
  const endMonth = getMonthKey(endDate);

  while (cursorMonth <= endMonth) {
    const monthStart = cursorMonth === getMonthKey(startDate) ? startDate : `${cursorMonth}-01`;
    const monthEnd =
      cursorMonth === endMonth
        ? endDate
        : addDays(`${addMonths(cursorMonth, 1)}-01`, -1);

    series.push({
      month: formatMonthLabel(cursorMonth),
      receitas: getTransactionRangeTotal(transactions, monthStart, monthEnd, ["income"])
    });

    cursorMonth = addMonths(cursorMonth, 1);
  }

  return series;
}

function buildSavingsRangePoint(
  transactions: Transaction[],
  fromDate: string,
  toDate: string,
  label: string,
  accumulatedSavings: number
) {
  const saved = getTransactionRangeTotal(transactions, fromDate, toDate, ["saving"]);
  const nextAccumulatedSavings = accumulatedSavings + saved;

  return {
    point: {
      month: label,
      economia: nextAccumulatedSavings
    },
    accumulatedSavings: nextAccumulatedSavings
  };
}

export function getSavingsSeriesByDateRange(transactions: Transaction[], fromDate: string, toDate: string) {
  const startDate = fromDate <= toDate ? fromDate : toDate;
  const endDate = fromDate <= toDate ? toDate : fromDate;
  const dayCount = getDayDistance(startDate, endDate);
  let accumulatedSavings = 0;

  if (dayCount <= 14) {
    return Array.from({ length: dayCount }, (_, index) => {
      const date = addDays(startDate, index);
      const result = buildSavingsRangePoint(transactions, date, date, getDayLabel(date), accumulatedSavings);
      accumulatedSavings = result.accumulatedSavings;

      return result.point;
    });
  }

  if (dayCount <= 62) {
    const series: Array<{ month: string; economia: number }> = [];
    let cursor = startDate;
    let weekIndex = 1;

    while (cursor <= endDate) {
      const rangeEnd = addDays(cursor, 6);
      const bucketEnd = rangeEnd <= endDate ? rangeEnd : endDate;
      const result = buildSavingsRangePoint(transactions, cursor, bucketEnd, `Sem ${weekIndex}`, accumulatedSavings);
      accumulatedSavings = result.accumulatedSavings;

      series.push(result.point);
      cursor = addDays(bucketEnd, 1);
      weekIndex += 1;
    }

    return series;
  }

  if (dayCount > 365) {
    const series: Array<{ month: string; economia: number }> = [];
    const startYear = Number(getYearKey(startDate));
    const endYear = Number(getYearKey(endDate));

    for (let year = startYear; year <= endYear; year += 1) {
      const yearKey = String(year);
      const yearStart = year === startYear ? startDate : `${yearKey}-01-01`;
      const yearEnd = year === endYear ? endDate : `${yearKey}-12-31`;
      const result = buildSavingsRangePoint(transactions, yearStart, yearEnd, yearKey, accumulatedSavings);
      accumulatedSavings = result.accumulatedSavings;

      series.push(result.point);
    }

    return series;
  }

  const series: Array<{ month: string; economia: number }> = [];
  let cursorMonth = getMonthKey(startDate);
  const endMonth = getMonthKey(endDate);

  while (cursorMonth <= endMonth) {
    const monthStart = cursorMonth === getMonthKey(startDate) ? startDate : `${cursorMonth}-01`;
    const monthEnd =
      cursorMonth === endMonth
        ? endDate
        : addDays(`${addMonths(cursorMonth, 1)}-01`, -1);
    const result = buildSavingsRangePoint(
      transactions,
      monthStart,
      monthEnd,
      formatMonthLabel(cursorMonth),
      accumulatedSavings
    );
    accumulatedSavings = result.accumulatedSavings;

    series.push(result.point);
    cursorMonth = addMonths(cursorMonth, 1);
  }

  return series;
}

function getBalanceRangeTotal(transactions: Transaction[], fromDate: string, toDate: string): number {
  const income = getTransactionRangeTotal(transactions, fromDate, toDate, ["income"]);
  const outflow = getTransactionRangeTotal(transactions, fromDate, toDate, ["expense", "credit", "saving"]);

  return Number((income - outflow).toFixed(2));
}

export function getBalanceSeriesByDateRange(transactions: Transaction[], fromDate: string, toDate: string) {
  const startDate = fromDate <= toDate ? fromDate : toDate;
  const endDate = fromDate <= toDate ? toDate : fromDate;
  const dayCount = getDayDistance(startDate, endDate);

  if (dayCount <= 14) {
    return Array.from({ length: dayCount }, (_, index) => {
      const date = addDays(startDate, index);

      return {
        month: getDayLabel(date),
        saldo: getBalanceRangeTotal(transactions, date, date)
      };
    });
  }

  if (dayCount <= 62) {
    const series: Array<{ month: string; saldo: number }> = [];
    let cursor = startDate;
    let weekIndex = 1;

    while (cursor <= endDate) {
      const rangeEnd = addDays(cursor, 6);
      const bucketEnd = rangeEnd <= endDate ? rangeEnd : endDate;

      series.push({
        month: `Sem ${weekIndex}`,
        saldo: getBalanceRangeTotal(transactions, cursor, bucketEnd)
      });

      cursor = addDays(bucketEnd, 1);
      weekIndex += 1;
    }

    return series;
  }

  if (dayCount > 365) {
    const series: Array<{ month: string; saldo: number }> = [];
    const startYear = Number(getYearKey(startDate));
    const endYear = Number(getYearKey(endDate));

    for (let year = startYear; year <= endYear; year += 1) {
      const yearKey = String(year);
      const yearStart = year === startYear ? startDate : `${yearKey}-01-01`;
      const yearEnd = year === endYear ? endDate : `${yearKey}-12-31`;

      series.push({
        month: yearKey,
        saldo: getBalanceRangeTotal(transactions, yearStart, yearEnd)
      });
    }

    return series;
  }

  const series: Array<{ month: string; saldo: number }> = [];
  let cursorMonth = getMonthKey(startDate);
  const endMonth = getMonthKey(endDate);

  while (cursorMonth <= endMonth) {
    const monthStart = cursorMonth === getMonthKey(startDate) ? startDate : `${cursorMonth}-01`;
    const monthEnd =
      cursorMonth === endMonth
        ? endDate
        : addDays(`${addMonths(cursorMonth, 1)}-01`, -1);

    series.push({
      month: formatMonthLabel(cursorMonth),
      saldo: getBalanceRangeTotal(transactions, monthStart, monthEnd)
    });

    cursorMonth = addMonths(cursorMonth, 1);
  }

  return series;
}

function getCreditCardRangeTotal(transactions: Transaction[], fromDate: string, toDate: string): number {
  const total = transactions
    .filter((transaction) => isCreditCardCharge(transaction))
    .filter((transaction) => transaction.date >= fromDate && transaction.date <= toDate)
    .reduce((sum, transaction) => sum + getCreditCardSpendingAmount(transaction), 0);

  return Math.max(0, Number(total.toFixed(2)));
}

export function getCreditCardSeriesByDateRange(transactions: Transaction[], fromDate: string, toDate: string) {
  const startDate = fromDate <= toDate ? fromDate : toDate;
  const endDate = fromDate <= toDate ? toDate : fromDate;
  const dayCount = getDayDistance(startDate, endDate);

  if (dayCount <= 14) {
    return Array.from({ length: dayCount }, (_, index) => {
      const date = addDays(startDate, index);

      return {
        week: getDayLabel(date),
        valor: getCreditCardRangeTotal(transactions, date, date)
      };
    });
  }

  if (dayCount <= 62) {
    const series: Array<{ week: string; valor: number }> = [];
    let cursor = startDate;

    while (cursor <= endDate) {
      const rangeEnd = addDays(cursor, 6);
      const bucketEnd = rangeEnd <= endDate ? rangeEnd : endDate;

      series.push({
        week: `${getDayLabel(cursor)}-${getDayLabel(bucketEnd)}`,
        valor: getCreditCardRangeTotal(transactions, cursor, bucketEnd)
      });

      cursor = addDays(bucketEnd, 1);
    }

    return series;
  }

  if (dayCount > 365) {
    const series: Array<{ week: string; valor: number }> = [];
    const startYear = Number(getYearKey(startDate));
    const endYear = Number(getYearKey(endDate));

    for (let year = startYear; year <= endYear; year += 1) {
      const yearKey = String(year);
      const yearStart = year === startYear ? startDate : `${yearKey}-01-01`;
      const yearEnd = year === endYear ? endDate : `${yearKey}-12-31`;

      series.push({
        week: yearKey,
        valor: getCreditCardRangeTotal(transactions, yearStart, yearEnd)
      });
    }

    return series;
  }

  const series: Array<{ week: string; valor: number }> = [];
  let cursorMonth = getMonthKey(startDate);
  const endMonth = getMonthKey(endDate);

  while (cursorMonth <= endMonth) {
    const monthStart = cursorMonth === getMonthKey(startDate) ? startDate : `${cursorMonth}-01`;
    const monthEnd =
      cursorMonth === endMonth
        ? endDate
        : addDays(`${addMonths(cursorMonth, 1)}-01`, -1);

    series.push({
      week: formatMonthLabel(cursorMonth),
      valor: getCreditCardRangeTotal(transactions, monthStart, monthEnd)
    });

    cursorMonth = addMonths(cursorMonth, 1);
  }

  return series;
}
