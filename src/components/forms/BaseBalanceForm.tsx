import { motion } from "framer-motion";
import { Save, Wallet } from "lucide-react";
import { FormEvent, useState } from "react";
import { useFinanceStore } from "../../store/financeStore";
import { formatCurrency } from "../../utils/format";

export function BaseBalanceForm() {
  const baseBalance = useFinanceStore((state) => state.baseBalance);
  const setBaseBalance = useFinanceStore((state) => state.setBaseBalance);
  const [value, setValue] = useState(String(baseBalance));

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextBalance = Number(value);

    if (!Number.isFinite(nextBalance)) return;

    setBaseBalance(nextBalance);
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-5">
      <div className="mb-4 flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-400/12 text-emerald-300">
          <Wallet size={20} />
        </div>
        <div>
          <h3 className="text-base font-black">Saldo disponível</h3>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Informe quanto você tem agora. Esse valor entra como base do saldo, sem contar como receita.
          </p>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-[1fr_auto_auto] md:items-end">
        <label>
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Saldo disponível</span>
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            type="number"
            step="0.01"
            placeholder="0"
            className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.08] px-4 py-3 text-sm outline-none transition focus:border-cyan-400/70"
          />
        </label>

        <div>
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Valor salvo</span>
          <div className="h-12 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm font-black text-[var(--text)]">
            {formatCurrency(baseBalance)}
          </div>
        </div>

        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-5 text-sm font-black text-slate-950 shadow-lg shadow-emerald-500/20"
        >
          <Save size={18} />
          Salvar saldo
        </motion.button>
      </div>
    </form>
  );
}
