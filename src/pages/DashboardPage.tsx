import { ArrowDownCircle, ArrowUpCircle, CreditCard, PiggyBank, Target, Wallet } from "lucide-react";
import { BalanceChart } from "../components/charts/BalanceChart";
import { CreditCardChart } from "../components/charts/CreditCardChart";
import { ExpenseCategoryChart } from "../components/charts/ExpenseCategoryChart";
import { RevenueChart } from "../components/charts/RevenueChart";
import { SavingsChart } from "../components/charts/SavingsChart";
import { BaseBalanceForm } from "../components/forms/BaseBalanceForm";
import { FilterBar } from "../components/forms/FilterBar";
import { TransactionForm } from "../components/forms/TransactionForm";
import { ChartCard } from "../components/ui/ChartCard";
import { GoalCard } from "../components/ui/GoalCard";
import { Page } from "../components/ui/Page";
import { StatCard } from "../components/ui/StatCard";
import { TransactionsTable } from "../components/ui/TransactionsTable";
import { useFinanceMetrics } from "../hooks/useFinanceMetrics";
import { useFinanceStore } from "../store/financeStore";
import type { Transaction } from "../types/finance";
import { formatCurrency } from "../utils/format";

interface AverageBadgeProps {
  label: string;
  value: number;
}

function AverageBadge({ label, value }: AverageBadgeProps) {
  return (
    <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.08] px-3 py-1 text-xs font-black text-[var(--text)]">
      {label}: {formatCurrency(value)}
    </span>
  );
}

function getLatestDescription(
  transactions: Transaction[],
  types: Transaction["type"][],
  label: string,
  emptyLabel: string
) {
  const latestTransaction = getLatestTransaction(transactions, types);

  return latestTransaction ? `${label}: ${latestTransaction.title}` : emptyLabel;
}

function getLatestTransaction(transactions: Transaction[], types: Transaction["type"][]) {
  return transactions.find((transaction) => types.includes(transaction.type));
}

function formatLatestAmount(transaction?: Transaction, savingAsPositive = false) {
  if (!transaction) return undefined;

  const isPositive = transaction.type === "income" || (savingAsPositive && transaction.type === "saving");

  return `${isPositive ? "+" : "-"}${formatCurrency(transaction.amount)}`;
}

export function DashboardPage() {
  const metrics = useFinanceMetrics();
  const selectedOperation = useFinanceStore((state) => state.selectedType);
  const isAllOperations = selectedOperation === "Todos";
  const showRevenueBlocks = isAllOperations || selectedOperation === "income";
  const showExpenseBlocks = isAllOperations || selectedOperation === "expense";
  const showSavingsBlocks = isAllOperations || selectedOperation === "saving";
  const showCreditBlocks = isAllOperations || selectedOperation === "credit";
  const visibleChartCount = [
    showRevenueBlocks,
    showExpenseBlocks,
    isAllOperations,
    showSavingsBlocks,
    showCreditBlocks
  ].filter(Boolean).length;
  const latestOverallTransaction = getLatestTransaction(metrics.filteredTransactions, ["income", "expense", "credit", "saving"]);
  const latestIncomeTransaction = getLatestTransaction(metrics.filteredTransactions, ["income"]);
  const latestOutflowTransaction = getLatestTransaction(metrics.filteredTransactions, ["expense", "credit", "saving"]);
  const latestExpenseTransaction = getLatestTransaction(metrics.filteredTransactions, ["expense"]);
  const latestSpendingTransaction = getLatestTransaction(metrics.filteredTransactions, ["expense", "credit"]);
  const latestSavingTransaction = getLatestTransaction(metrics.filteredTransactions, ["saving"]);
  const latestCreditTransaction = getLatestTransaction(metrics.filteredTransactions, ["credit"]);
  const latestOverallTrend = formatLatestAmount(latestOverallTransaction);
  const latestIncomeTrend = formatLatestAmount(latestIncomeTransaction);
  const latestOutflowTrend = formatLatestAmount(latestOutflowTransaction);
  const latestExpenseTrend = formatLatestAmount(latestExpenseTransaction);
  const latestSpendingTrend = formatLatestAmount(latestSpendingTransaction);
  const latestSavingTrend = formatLatestAmount(latestSavingTransaction, true);
  const latestCreditTrend = formatLatestAmount(latestCreditTransaction);
  const latestOverallDescription = getLatestDescription(
    metrics.filteredTransactions,
    ["income", "expense", "credit", "saving"],
    "Última movimentação",
    "Nenhuma movimentação no período."
  );
  const latestIncomeDescription = getLatestDescription(
    metrics.filteredTransactions,
    ["income"],
    "Última receita",
    "Nenhuma receita no período."
  );
  const latestOutflowDescription = getLatestDescription(
    metrics.filteredTransactions,
    ["expense", "credit", "saving"],
    "Última saída",
    "Nenhuma saída no período."
  );
  const latestExpenseDescription = getLatestDescription(
    metrics.filteredTransactions,
    ["expense"],
    "Última despesa",
    "Nenhuma despesa no período."
  );
  const latestSpendingDescription = getLatestDescription(
    metrics.filteredTransactions,
    ["expense", "credit"],
    "Último gasto",
    "Nenhum gasto no período."
  );
  const latestSavingDescription = getLatestDescription(
    metrics.filteredTransactions,
    ["saving"],
    "Última economia",
    "Nenhuma economia no período."
  );
  const latestCreditDescription = getLatestDescription(
    metrics.filteredTransactions,
    ["credit"],
    "Última compra",
    "Nenhuma compra no cartão."
  );

  return (
    <Page
      title="Dashboard geral"
      description="Visão premium das suas finanças com saldo, receitas, despesas, cartão, economia, metas e movimentações recentes."
    >
      <div className={`grid gap-4 sm:grid-cols-2 ${isAllOperations ? "xl:grid-cols-5" : "xl:grid-cols-3"}`}>
        {isAllOperations && (
          <StatCard
            title="Saldo disponível"
            value={formatCurrency(metrics.currentBalance)}
            description={latestOverallDescription}
            icon={Wallet}
            tone="emerald"
            trend={latestOverallTrend}
          />
        )}

        {showRevenueBlocks && (
          <StatCard
            title="Entradas no período"
            value={formatCurrency(metrics.monthlyIncome)}
            description={latestIncomeDescription}
            icon={ArrowUpCircle}
            tone="cyan"
            trend={latestIncomeTrend}
          />
        )}

        {isAllOperations && (
          <StatCard
            title="Saídas no período"
            value={formatCurrency(metrics.monthlyOutflow)}
            description={latestOutflowDescription}
            icon={ArrowDownCircle}
            tone="rose"
            trend={latestOutflowTrend}
          />
        )}

        {selectedOperation === "expense" && (
          <StatCard
            title="Despesas no período"
            value={formatCurrency(metrics.monthlySpending)}
            description={latestExpenseDescription}
            icon={ArrowDownCircle}
            tone="rose"
            trend={latestExpenseTrend}
          />
        )}

        {selectedOperation === "saving" && (
          <StatCard
            title="Economia no período"
            value={formatCurrency(metrics.monthlyOutflow)}
            description={latestSavingDescription}
            icon={PiggyBank}
            tone="emerald"
            trend={latestSavingTrend}
          />
        )}

        {showCreditBlocks && (
          <StatCard
            title={isAllOperations ? "Gastos no período" : "Cartão no período"}
            value={formatCurrency(metrics.monthlySpending)}
            description={isAllOperations ? latestSpendingDescription : latestCreditDescription}
            icon={CreditCard}
            tone="amber"
            trend={isAllOperations ? latestSpendingTrend : latestCreditTrend}
          />
        )}

        {isAllOperations && (
          <StatCard
            title="Meta financeira"
            value={`${metrics.mainGoalProgress}%`}
            description={metrics.mainGoal?.title ?? "Nenhuma meta cadastrada."}
            icon={Target}
            tone="violet"
          />
        )}
      </div>

      <BaseBalanceForm />
      <TransactionForm />
      <FilterBar />

      <div className={`grid gap-5 ${visibleChartCount > 1 ? "xl:grid-cols-2" : ""}`}>
        {showRevenueBlocks && (
          <ChartCard
            title="Receitas no período"
            description="Evolução das entradas no filtro atual."
            action={<AverageBadge label="Média" value={metrics.averageIncome} />}
          >
            <RevenueChart
              transactions={metrics.filteredTransactions}
              fromDate={metrics.selectedFromDate}
              toDate={metrics.selectedToDate}
            />
          </ChartCard>
        )}

        {showExpenseBlocks && (
          <ChartCard
            title="Despesas por categoria"
            description="Distribuição dos principais gastos."
            action={<AverageBadge label="Média gastos" value={metrics.averageSpending} />}
          >
            <ExpenseCategoryChart transactions={metrics.filteredTransactions} />
          </ChartCard>
        )}

        {isAllOperations && (
          <ChartCard title="Saldo mensal" action={<AverageBadge label="Média" value={metrics.averageNet} />}>
            <BalanceChart
              transactions={metrics.filteredTransactions}
              fromDate={metrics.selectedFromDate}
              toDate={metrics.selectedToDate}
            />
          </ChartCard>
        )}

        {showSavingsBlocks && (
          <ChartCard title="Economia acumulada" action={<AverageBadge label="Média mês" value={metrics.averageSaving} />}>
            <SavingsChart
              transactions={metrics.filteredTransactions}
              fromDate={metrics.selectedFromDate}
              toDate={metrics.selectedToDate}
            />
          </ChartCard>
        )}

        {showCreditBlocks && (
          <ChartCard title="Gastos no cartão de crédito" action={<AverageBadge label="Média mês" value={metrics.averageCredit} />}>
            <CreditCardChart
              transactions={metrics.filteredTransactions}
              fromDate={metrics.selectedFromDate}
              toDate={metrics.selectedToDate}
            />
          </ChartCard>
        )}
      </div>

      <TransactionsTable transactions={metrics.latestTransactions} compact />

      {isAllOperations && metrics.mainGoal && <GoalCard goal={metrics.mainGoal} />}
    </Page>
  );
}
