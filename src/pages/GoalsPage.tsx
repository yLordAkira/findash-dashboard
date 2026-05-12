import { CheckCircle2, Target, Trophy, Wallet } from "lucide-react";
import { GoalForm } from "../components/forms/GoalForm";
import { GoalCard } from "../components/ui/GoalCard";
import { Page } from "../components/ui/Page";
import { StatCard } from "../components/ui/StatCard";
import { useFinanceStore } from "../store/financeStore";
import { formatCurrency } from "../utils/format";
import { getGoalProgress } from "../utils/finance";

export function GoalsPage() {
  const goals = useFinanceStore((state) => state.goals);
  const activeGoals = goals.filter((goal) => getGoalProgress(goal) < 100);
  const completedGoals = goals.filter((goal) => getGoalProgress(goal) >= 100);
  const totalTarget = goals.reduce((sum, goal) => sum + goal.targetAmount, 0);
  const totalCurrent = goals.reduce((sum, goal) => sum + goal.currentAmount, 0);
  const progress = totalTarget > 0 ? Math.round((totalCurrent / totalTarget) * 100) : 0;

  return (
    <Page title="Metas financeiras" description="Planeje objetivos, acompanhe progresso e mantenha foco no crescimento financeiro.">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Objetivo total" value={formatCurrency(totalTarget)} description="Soma de todas as metas." icon={Target} tone="violet" />
        <StatCard title="Acumulado" value={formatCurrency(totalCurrent)} description="Valor já reservado." icon={Wallet} tone="emerald" />
        <StatCard title="Progresso geral" value={`${progress}%`} description="Avanço consolidado." icon={Trophy} tone="cyan" />
      </div>

      <GoalForm />

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="text-lg font-black">Metas em andamento</h3>
            <p className="mt-1 text-xs text-[var(--muted)]">Objetivos que ainda precisam de aporte para chegar a 100%.</p>
          </div>
          <span className="rounded-full border border-white/10 bg-white/[0.08] px-3 py-1 text-xs font-black">
            {activeGoals.length}
          </span>
        </div>

        <div className="grid gap-5 xl:grid-cols-3">
          {activeGoals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="text-lg font-black">Metas concluídas</h3>
            <p className="mt-1 text-xs text-[var(--muted)]">Metas que já atingiram ou passaram do valor objetivo.</p>
          </div>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-black text-emerald-300">
            {completedGoals.length}
          </span>
        </div>

        {completedGoals.length > 0 ? (
          <div className="grid gap-5 xl:grid-cols-3">
            {completedGoals.map((goal) => (
              <GoalCard key={goal.id} goal={goal} />
            ))}
          </div>
        ) : (
          <div className="glass-card grid min-h-[180px] place-items-center rounded-3xl p-6 text-center">
            <div>
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-emerald-400/10 text-emerald-300">
                <CheckCircle2 />
              </div>
              <h3 className="mt-4 font-black">Nenhuma meta concluída ainda</h3>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Quando uma meta chegar a 100%, ela aparecerá automaticamente aqui.
              </p>
            </div>
          </div>
        )}
      </section>
    </Page>
  );
}
