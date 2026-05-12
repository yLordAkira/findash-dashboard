import { ArrowDownCircle, Flame, Receipt } from "lucide-react";
import { ExpenseCategoryChart } from "../components/charts/ExpenseCategoryChart";
import { DateRangeFilter } from "../components/forms/DateRangeFilter";
import { ScopedTransactionForm } from "../components/forms/ScopedTransactionForm";
import { ChartCard } from "../components/ui/ChartCard";
import { Page } from "../components/ui/Page";
import { StatCard } from "../components/ui/StatCard";
import { TransactionsTable } from "../components/ui/TransactionsTable";
import { expenseFormCategories } from "../constants/categories";
import { useDateRangeFilter } from "../hooks/useDateRangeFilter";
import { useFinanceStore } from "../store/financeStore";
import { formatCurrency } from "../utils/format";

export function ExpensesPage() {
  const transactions = useFinanceStore((state) => state.transactions);
  const expenses = transactions.filter((transaction) => transaction.type === "expense");
  const {
    fromDate,
    toDate,
    query,
    paymentMethod,
    maxDate,
    setFromDate,
    setToDate,
    setQuery,
    setPaymentMethod,
    resetFilters,
    filteredTransactions: visibleExpenses
  } = useDateRangeFilter(expenses);
  const total = visibleExpenses.reduce((sum, transaction) => sum + transaction.amount, 0);
  const biggest = Math.max(...visibleExpenses.map((transaction) => transaction.amount), 0);

  return (
    <Page title="Despesas" description="Veja para onde seu dinheiro está indo e identifique categorias que precisam de ajuste.">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Despesas totais" value={formatCurrency(total)} description="Saídas diretas registradas." icon={ArrowDownCircle} tone="rose" />
        <StatCard title="Maior gasto" value={formatCurrency(biggest)} description="Maior despesa individual." icon={Flame} tone="amber" />
        <StatCard title="Quantidade" value={`${visibleExpenses.length}`} description="Transações de despesa." icon={Receipt} tone="cyan" />
      </div>

      <ScopedTransactionForm
        title="Nova despesa"
        description="Cadastre gastos fixos, contas da casa, transporte ou alimentação."
        transactionType="expense"
        categories={[...expenseFormCategories]}
        placeholder="Nome da despesa"
        buttonLabel="Adicionar despesa"
        account="Conta principal"
      />
      <DateRangeFilter
        title="Filtro de despesas"
        description="Filtre saídas por data inicial e data final."
        query={query}
        paymentMethod={paymentMethod}
        paymentMethodOptions={[
          { label: "Pix", value: "pix" },
          { label: "Cartão de débito", value: "debit_card" },
          { label: "Cartão de crédito", value: "credit_card" }
        ]}
        fromDate={fromDate}
        toDate={toDate}
        maxDate={maxDate}
        onQueryChange={setQuery}
        onPaymentMethodChange={setPaymentMethod}
        onFromDateChange={setFromDate}
        onToDateChange={setToDate}
        onReset={resetFilters}
      />

      <ChartCard title="Gráfico de despesas por categoria" description="Distribuição visual das despesas por prioridade e impacto.">
        <ExpenseCategoryChart transactions={visibleExpenses} />
      </ChartCard>

      <TransactionsTable transactions={visibleExpenses} />
    </Page>
  );
}
