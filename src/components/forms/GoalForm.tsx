import { motion } from "framer-motion";
import { CalendarDays, Flag, Plus, Target, Wallet } from "lucide-react";
import { FormEvent, useState } from "react";
import { useFinanceStore } from "../../store/financeStore";
import { getDateKey } from "../../utils/format";

const categories = ["Segurança", "Tecnologia", "Lazer", "Educação", "Moradia"];

function getDefaultDeadline() {
  const date = new Date();
  date.setMonth(date.getMonth() + 6);

  return getDateKey(date);
}

export function GoalForm() {
  const addGoal = useFinanceStore((state) => state.addGoal);
  const [title, setTitle] = useState("");
  const [targetAmount, setTargetAmount] = useState("0");
  const [currentAmount, setCurrentAmount] = useState("0");
  const [deadline, setDeadline] = useState(getDefaultDeadline);
  const [category, setCategory] = useState(categories[0]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const target = Number(targetAmount);
    const current = Number(currentAmount);

    if (!title.trim() || target <= 0 || current < 0 || !deadline) return;

    addGoal({
      title: title.trim(),
      targetAmount: target,
      currentAmount: current,
      deadline,
      category
    });

    setTitle("");
    setTargetAmount("0");
    setCurrentAmount("0");
    setDeadline(getDefaultDeadline());
    setCategory(categories[0]);
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-5">
      <div className="mb-4 flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-violet-400/12 text-violet-300">
          <Target size={20} />
        </div>
        <div>
          <h3 className="text-base font-black">Nova meta</h3>
          <p className="mt-1 text-xs text-[var(--muted)]">Cadastre um objetivo e acompanhe o progresso na lista.</p>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr_0.8fr_auto]">
        <label className="relative">
          <Flag className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" size={17} />
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Nome da meta"
            className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.08] py-3 pl-11 pr-4 text-sm outline-none transition focus:border-cyan-400/70"
          />
        </label>

        <label className="relative">
          <Target className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" size={17} />
          <input
            value={targetAmount}
            onChange={(event) => setTargetAmount(event.target.value)}
            type="number"
            min="0"
            step="0.01"
            placeholder="Objetivo"
            className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.08] py-3 pl-11 pr-4 text-sm outline-none transition focus:border-cyan-400/70"
          />
        </label>

        <label className="relative">
          <Wallet className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" size={17} />
          <input
            value={currentAmount}
            onChange={(event) => setCurrentAmount(event.target.value)}
            type="number"
            min="0"
            step="0.01"
            placeholder="Atual"
            className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.08] py-3 pl-11 pr-4 text-sm outline-none transition focus:border-cyan-400/70"
          />
        </label>

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="h-12 rounded-2xl border border-white/10 bg-[var(--panel-strong)] px-4 py-3 text-sm outline-none transition focus:border-cyan-400/70"
        >
          {categories.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>

        <label className="relative">
          <CalendarDays className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" size={17} />
          <input
            value={deadline}
            onChange={(event) => setDeadline(event.target.value)}
            type="date"
            min={getDateKey()}
            className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.08] py-3 pl-11 pr-4 text-sm outline-none transition focus:border-cyan-400/70"
          />
        </label>

        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-400 to-cyan-400 px-5 text-sm font-black text-slate-950 shadow-lg shadow-violet-500/20"
        >
          <Plus size={18} />
          Adicionar
        </motion.button>
      </div>
    </form>
  );
}
