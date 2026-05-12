import { ArrowUpCircle, BadgeDollarSign, BriefcaseBusiness } from "lucide-react";
import { RevenueChart } from "../components/charts/RevenueChart";
import { DateRangeFilter } from "../components/forms/DateRangeFilter";
import { ScopedTransactionForm } from "../components/forms/ScopedTransactionForm";
import { ChartCard } from "../components/ui/ChartCard";
import { Page } from "../components/ui/Page";
import { StatCard } from "../components/ui/StatCard";
import { TransactionsTable } from "../components/ui/TransactionsTable";
import { incomeCategories } from "../constants/categories";
import { useDateRangeFilter } from "../hooks/useDateRangeFilter";
import { useFinanceStore } from "../store/financeStore";
import { formatCurrency } from "../utils/format";

export function RevenuePage() {
  const transactions = useFinanceStore((state) => state.transactions);
  const incomes = transactions.filter((transaction) => transaction.type === "income");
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
    filteredTransactions: visibleIncomes
  } = useDateRangeFilter(incomes);
  const total = visibleIncomes.reduce((sum, transaction) => sum + transaction.amount, 0);
  const freelance = visibleIncomes
    .filter((transaction) => transaction.category === "Freelance")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  return (
    <Page title="Receitas" description="Controle suas entradas, fontes de renda, pagamentos recebidos e evolução mensal.">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Receita total" value={formatCurrency(total)} description="Total de entradas registradas." icon={ArrowUpCircle} tone="emerald" />
        <StatCard title="Freelances" value={formatCurrency(freelance)} description="Receitas extras no período." icon={BriefcaseBusiness} tone="cyan" />
        <StatCard title="Ticket médio" value={formatCurrency(total / Math.max(visibleIncomes.length, 1))} description="Média por recebimento." icon={BadgeDollarSign} tone="violet" />
      </div>

      <ScopedTransactionForm
        title="Nova receita"
        description="Cadastre salário, freelance ou outra entrada."
        transactionType="income"
        categories={[...incomeCategories]}
        placeholder="Nome da receita"
        buttonLabel="Adicionar receita"
        account="Conta principal"
      />
      <DateRangeFilter
        title="Filtro de receitas"
        description="Filtre entradas por data inicial e data final."
        query={query}
        paymentMethod={paymentMethod}
        fromDate={fromDate}
        toDate={toDate}
        maxDate={maxDate}
        onQueryChange={setQuery}
        onPaymentMethodChange={setPaymentMethod}
        onFromDateChange={setFromDate}
        onToDateChange={setToDate}
        onReset={resetFilters}
      />

      <ChartCard title="Gráfico de receitas" description="Acompanhe as entradas conforme o período filtrado.">
        <RevenueChart transactions={visibleIncomes} fromDate={fromDate} toDate={toDate} />
      </ChartCard>

      <TransactionsTable transactions={visibleIncomes} hidePaymentSource />
    </Page>
  );
}
