import { motion } from "framer-motion";
import { CheckCircle2, Target, Trash2 } from "lucide-react";
import { useFinanceStore } from "../../store/financeStore";
import type { Goal } from "../../types/finance";
import { formatCurrency, formatDate } from "../../utils/format";
import { getGoalProgress } from "../../utils/finance";
import { ProgressBar } from "./ProgressBar";

interface GoalCardProps {
  goal: Goal;
}

export function GoalCard({ goal }: GoalCardProps) {
  const deleteGoal = useFinanceStore((state) => state.deleteGoal);
  const progress = getGoalProgress(goal);
  const isCompleted = progress >= 100;

  function handleDelete() {
    const confirmed = window.confirm(`Remover a meta "${goal.title}"? Esta ação não pode ser desfeita.`);

    if (confirmed) {
      deleteGoal(goal.id);
    }
  }

  return (
    <motion.article whileHover={{ y: -5 }} className="glass-card rounded-3xl p-5">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="truncate text-sm font-black">{goal.title}</p>
            {isCompleted && (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-1 text-[10px] font-black text-emerald-300">
                <CheckCircle2 size={12} />
                Concluída
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-[var(--muted)]">{goal.category} • até {formatDate(goal.deadline)}</p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handleDelete}
            aria-label={`Remover meta ${goal.title}`}
            title="Remover meta"
            className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-[var(--muted)] transition hover:border-rose-400/40 hover:bg-rose-400/10 hover:text-rose-300"
          >
            <Trash2 size={16} />
          </button>
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-violet-400/12 text-violet-300">
            <Target size={20} />
          </div>
        </div>
      </div>

      <ProgressBar value={progress} label="Progresso da meta" />

      <div className="mt-5 flex items-center justify-between text-sm">
        <span className="text-[var(--muted)]">Atual</span>
        <strong>{formatCurrency(goal.currentAmount)}</strong>
      </div>
      <div className="mt-2 flex items-center justify-between text-sm">
        <span className="text-[var(--muted)]">Objetivo</span>
        <strong>{formatCurrency(goal.targetAmount)}</strong>
      </div>
    </motion.article>
  );
}
