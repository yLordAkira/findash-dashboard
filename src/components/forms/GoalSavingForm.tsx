import { motion } from "framer-motion";
import { CalendarDays, Plus } from "lucide-react";
import { FormEvent, useState } from "react";
import { useFinanceStore } from "../../store/financeStore";
import { getDateKey, getMonthKey } from "../../utils/format";
import { getGoalProgress } from "../../utils/finance";

function getTransactionStatus(date: string) {
  return date > getDateKey() ? "scheduled" : "paid";
}

export function GoalSavingForm() {
  const addTransaction = useFinanceStore((state) => state.addTransaction);
  const setSelectedMonth = useFinanceStore((state) => state.setSelectedMonth);
  const goals = useFinanceStore((state) => state.goals);
  const activeGoals = goals.filter((goal) => getGoalProgress(goal) < 100);
  const [selectedGoalId, setSelectedGoalId] = useState(activeGoals[0]?.id ?? "");
  const [amount, setAmount] = useState("0");
  const [date, setDate] = useState(getDateKey);
  const selectedGoal = activeGoals.find((goal) => goal.id === selectedGoalId) ?? activeGoals[0];
  const hasActiveGoals = activeGoals.length > 0;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsedAmount = Number(amount);

    if (!selectedGoal || parsedAmount <= 0 || !date) return;

    addTransaction({
      title: `Aporte para ${selectedGoal.title}`,
      amount: parsedAmount,
      type: "saving",
      category: selectedGoal.title,
      date,
      status: getTransactionStatus(date),
      account: "Caixinha"
    });

    setSelectedMonth(getMonthKey(date));
    setAmount("0");
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-5">
      <div className="mb-4">
        <h3 className="text-base font-black">Nova economia</h3>
        <p className="mt-1 text-xs text-[var(--muted)]">Escolha uma meta cadastrada, informe o valor e a data.</p>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-[1.2fr_0.7fr_0.8fr_auto]">
        <label>
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Meta</span>
          <select
            value={selectedGoal?.id ?? ""}
            onChange={(event) => setSelectedGoalId(event.target.value)}
            disabled={!hasActiveGoals}
            className="h-12 w-full rounded-2xl border border-white/10 bg-[var(--panel-strong)] px-4 py-3 text-sm outline-none transition focus:border-cyan-400/70 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {hasActiveGoals ? (
              activeGoals.map((goal) => (
                <option key={goal.id} value={goal.id}>
                  {goal.title}
                </option>
              ))
            ) : (
              <option>Nenhuma meta em andamento</option>
            )}
          </select>
        </label>

        <label>
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Valor</span>
          <input
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            type="number"
            min="0"
            step="0.01"
            placeholder="0"
            className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.08] px-4 py-3 text-sm outline-none transition focus:border-cyan-400/70"
          />
        </label>

        <label className="relative">
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Data</span>
          <CalendarDays className="pointer-events-none absolute left-4 top-[2.55rem] text-[var(--muted)]" size={17} />
          <input
            value={date}
            onChange={(event) => setDate(event.target.value)}
            type="date"
            className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.08] py-3 pl-11 pr-4 text-sm outline-none transition focus:border-cyan-400/70"
          />
        </label>

        <motion.button
          whileHover={{ y: hasActiveGoals ? -2 : 0 }}
          whileTap={{ scale: hasActiveGoals ? 0.97 : 1 }}
          disabled={!hasActiveGoals}
          className="inline-flex h-12 items-center justify-center gap-2 self-end rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-5 text-sm font-black text-slate-950 shadow-lg shadow-emerald-500/20 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Plus size={18} />
          Adicionar economia
        </motion.button>
      </div>
    </form>
  );
}
