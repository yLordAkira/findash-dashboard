import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FormEvent, useState } from "react";
import { transactionCategoriesByType } from "../../constants/categories";
import { useFinanceStore } from "../../store/financeStore";
import type { TransactionType } from "../../types/finance";
import { getCurrentMonthKey, getDateKey, getMonthKey } from "../../utils/format";

function getDefaultTransactionDate(monthKey: string): string {
  const currentDate = getDateKey();
  const currentMonth = getCurrentMonthKey();

  if (!monthKey || monthKey === currentMonth) {
    return currentDate;
  }

  return `${monthKey}-05`;
}

export function TransactionForm() {
  const addTransaction = useFinanceStore((state) => state.addTransaction);
  const selectedMonth = useFinanceStore((state) => state.selectedMonth);
  const setSelectedMonth = useFinanceStore((state) => state.setSelectedMonth);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("0");
  const [customDate, setCustomDate] = useState<string | null>(null);
  const [type, setType] = useState<TransactionType>("expense");
  const [category, setCategory] = useState(transactionCategoriesByType.expense[0]);
  const categoryOptions = transactionCategoriesByType[type];
  const transactionMonth = selectedMonth || getCurrentMonthKey();
  const transactionDate = customDate ?? getDefaultTransactionDate(transactionMonth);

  function handleTypeChange(nextType: TransactionType) {
    setType(nextType);
    setCategory(transactionCategoriesByType[nextType][0] ?? "");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim() || Number(amount) <= 0) return;

    const monthKey = getMonthKey(transactionDate);
    const currentDate = getDateKey();

    addTransaction({
      title,
      amount: Number(amount),
      type,
      category,
      date: transactionDate,
      status: type === "credit" ? "pending" : transactionDate > currentDate ? "scheduled" : "paid",
      account: type === "credit" ? "Cartão de crédito" : "Carteira digital"
    });

    setSelectedMonth(monthKey);
    setTitle("");
    setAmount("0");
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-5">
      <div className="mb-4">
        <h3 className="text-base font-black">Cadastro rápido</h3>
        <p className="mt-1 text-xs text-[var(--muted)]">Adicione entradas, saídas, economia ou cartão.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-7">
        <label className="sm:col-span-2 xl:col-span-2">
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Título da movimentação</span>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Digite o título"
            className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.08] px-4 py-3 text-sm outline-none transition focus:border-cyan-400/70"
          />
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

        <label>
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Data</span>
          <input
            value={transactionDate}
            onChange={(event) => setCustomDate(event.target.value)}
            type="date"
            className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.08] px-4 py-3 text-sm outline-none transition focus:border-cyan-400/70"
          />
        </label>

        <label>
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Operação</span>
          <select
            value={type}
            onChange={(event) => handleTypeChange(event.target.value as TransactionType)}
            className="h-12 w-full rounded-2xl border border-white/10 bg-[var(--panel-strong)] px-4 py-3 text-sm outline-none transition focus:border-cyan-400/70"
          >
            <option value="income">Receita</option>
            <option value="expense">Despesa</option>
            <option value="credit">Cartão</option>
            <option value="saving">Economia</option>
          </select>
        </label>

        <label>
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Tipo</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="h-12 w-full rounded-2xl border border-white/10 bg-[var(--panel-strong)] px-4 py-3 text-sm outline-none transition focus:border-cyan-400/70"
          >
            {categoryOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>

        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex h-12 items-center justify-center gap-2 self-end rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-5 py-3 text-sm font-black text-slate-950 shadow-lg shadow-emerald-500/20"
        >
          <Plus size={18} />
          Adicionar
        </motion.button>
      </div>
    </form>
  );
}
