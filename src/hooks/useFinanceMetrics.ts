import { useMemo } from "react";
import { useFinanceStore } from "../store/financeStore";
import {
  buildMonthlySeries,
  filterTransactions,
  getCurrentBalance,
  getGoalProgress,
  getTotalExpenses,
  getTotalIncome,
  getTotalOutflow,
  sortTransactionsByDate
} from "../utils/finance";

function getAverage(values: number[]): number {
  if (values.length === 0) return 0;

  return values.reduce((total, value) => total + value, 0) / values.length;
}

export function useFinanceMetrics() {
  const {
    transactions,
    goals,
    selectedMonth,
    selectedFromDate,
    selectedToDate,
    selectedCategory,
    selectedType,
    searchQuery,
    baseBalance,
    creditCard
  } = useFinanceStore();

  return useMemo(() => {
    const filteredTransactions = filterTransactions(transactions, {
      fromDate: selectedFromDate,
      toDate: selectedToDate,
      category: selectedCategory,
      type: selectedType,
      query: searchQuery
    });
    const monthlyTransactions = filteredTransactions;
    const monthlySeries = buildMonthlySeries(transactions, selectedMonth);
    const activeMonthlySeries = monthlySeries.filter((month) => month.receitas > 0 || month.saidas > 0);

    const mainGoal = goals[0];
    const monthlyIncome = getTotalIncome(monthlyTransactions);
    const monthlyOutflow = getTotalOutflow(monthlyTransactions);
    const averageIncome = getAverage(activeMonthlySeries.map((month) => month.receitas));
    const averageOutflow = getAverage(activeMonthlySeries.map((month) => month.saidas));
    const averageSpending = getAverage(activeMonthlySeries.map((month) => month.despesas));
    const averageNet = getAverage(activeMonthlySeries.map((month) => month.saldo));
    const averageSaving = getAverage(activeMonthlySeries.map((month) => month.economiaMensal));
    const averageCredit = getAverage(activeMonthlySeries.map((month) => month.cartao));

    return {
      currentBalance: getCurrentBalance(transactions, baseBalance),
      baseBalance,
      totalIncome: getTotalIncome(transactions),
      totalOutflow: getTotalOutflow(transactions),
      monthlyIncome,
      monthlyOutflow,
      monthlyNet: monthlyIncome - monthlyOutflow,
      averageIncome,
      averageOutflow,
      averageSpending,
      averageNet,
      averageSaving,
      averageCredit,
      totalExpenses: getTotalExpenses(transactions),
      monthlySpending: getTotalExpenses(monthlyTransactions),
      mainGoal,
      mainGoalProgress: mainGoal ? getGoalProgress(mainGoal) : 0,
      filteredTransactions,
      latestTransactions: sortTransactionsByDate(filteredTransactions).slice(0, 6),
      monthlySeries,
      selectedFromDate,
      selectedToDate,
      creditUsed: creditCard.used,
      creditLimit: creditCard.limit
    };
  }, [
    transactions,
    goals,
    selectedMonth,
    selectedFromDate,
    selectedToDate,
    selectedCategory,
    selectedType,
    searchQuery,
    baseBalance,
    creditCard
  ]);
}
