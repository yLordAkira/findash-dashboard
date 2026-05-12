import { PiggyBank, ShieldCheck, Sparkles } from "lucide-react";
import { SavingsChart } from "../components/charts/SavingsChart";
import { DateRangeFilter } from "../components/forms/DateRangeFilter";
import { GoalSavingForm } from "../components/forms/GoalSavingForm";
import { ChartCard } from "../components/ui/ChartCard";
import { GoalCard } from "../components/ui/GoalCard";
import { Page } from "../components/ui/Page";
import { StatCard } from "../components/ui/StatCard";
import { TransactionsTable } from "../components/ui/TransactionsTable";
import { useDateRangeFilter } from "../hooks/useDateRangeFilter";
import { useFinanceStore } from "../store/financeStore";
import { formatCurrency } from "../utils/format";
import { getGoalProgress } from "../utils/finance";

export function SavingsPage() {
  const transactions = useFinanceStore((state) => state.transactions);
  const goals = useFinanceStore((state) => state.goals);
  const savings = transactions.filter((transaction) => transaction.type === "saving");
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
    filteredTransactions: visibleSavings
  } = useDateRangeFilter(savings);
  const total = visibleSavings.reduce((sum, transaction) => sum + transaction.amount, 0);
  const mainGoalProgress = goals[0] ? getGoalProgress(goals[0]) : 0;
  const activeGoals = goals.filter((goal) => getGoalProgress(goal) < 100);
  const completedGoals = goals.filter((goal) => getGoalProgress(goal) >= 100);

  return (
    <Page title="Economia" description="Acompanhe reserva de emergência, economia mensal e evolução do dinheiro guardado.">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Economia registrada" value={formatCurrency(total)} description="Valor guardado nas movimentações." icon={PiggyBank} tone="emerald" />
        <StatCard title="Metas ativas" value={`${goals.length}`} description="Objetivos financeiros em andamento." icon={Sparkles} tone="violet" />
        <StatCard title="Segurança" value={`${mainGoalProgress}%`} description="Progresso da reserva principal." icon={ShieldCheck} tone="cyan" />
      </div>

      <GoalSavingForm />
      <DateRangeFilter
        title="Filtro de economia"
        description="Filtre valores guardados por data inicial e data final."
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

      <ChartCard title="Gráfico de economia acumulada" description="Evolução do dinheiro guardado conforme o período filtrado.">
        <SavingsChart transactions={visibleSavings} fromDate={fromDate} toDate={toDate} />
      </ChartCard>

      <section>
        <div className="mb-4">
          <h2 className="text-xl font-black tracking-tight">Metas em andamento</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">Objetivos que ainda estão recebendo aportes.</p>
        </div>
        <div className="grid gap-5 xl:grid-cols-3">
          {activeGoals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4">
          <h2 className="text-xl font-black tracking-tight">Metas concluídas</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">Objetivos finalizados e mantidos como histórico.</p>
        </div>
        <div className="grid gap-5 xl:grid-cols-3">
          {completedGoals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} />
          ))}
        </div>
      </section>

      <TransactionsTable transactions={visibleSavings} />
    </Page>
  );
}
