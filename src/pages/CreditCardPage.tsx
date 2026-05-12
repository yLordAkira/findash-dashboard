import { FormEvent, useState } from "react";
import { CreditCard, Gauge, ReceiptText, Save } from "lucide-react";
import { CreditCardChart } from "../components/charts/CreditCardChart";
import { DateRangeFilter } from "../components/forms/DateRangeFilter";
import { ChartCard } from "../components/ui/ChartCard";
import { Page } from "../components/ui/Page";
import { StatCard } from "../components/ui/StatCard";
import { TransactionsTable } from "../components/ui/TransactionsTable";
import { useDateRangeFilter } from "../hooks/useDateRangeFilter";
import { useFinanceStore } from "../store/financeStore";
import { formatCurrency, getMonthKey } from "../utils/format";
import {
  getCreditCardDebtDelta,
  getCreditCardSpendingAmount,
  isCreditCardBillPayment,
  isCreditCardCharge
} from "../utils/finance";

export function CreditCardPage() {
  const creditCard = useFinanceStore((state) => state.creditCard);
  const transactions = useFinanceStore((state) => state.transactions);
  const updateCreditCardSettings = useFinanceStore((state) => state.updateCreditCardSettings);
  const [cardLimit, setCardLimit] = useState(() => String(creditCard.limit));
  const [cardDueDay, setCardDueDay] = useState(() => String(creditCard.dueDay));
  const [savedSettings, setSavedSettings] = useState(false);
  const creditTransactions = transactions.filter(
    (transaction) => isCreditCardCharge(transaction) || isCreditCardBillPayment(transaction)
  );
  const {
    fromDate,
    toDate,
    query,
    maxDate,
    setFromDate,
    setToDate,
    setQuery,
    resetFilters,
    filteredTransactions: visibleCreditTransactions
  } = useDateRangeFilter(creditTransactions);
  const periodSpending = Math.max(
    0,
    visibleCreditTransactions.reduce((sum, transaction) => sum + getCreditCardSpendingAmount(transaction), 0)
  );
  const periodUsed = Math.max(
    0,
    visibleCreditTransactions.reduce((sum, transaction) => sum + getCreditCardDebtDelta(transaction), 0)
  );
  const totalLimit = creditCard.limit;
  const availableLimit = Math.max(0, totalLimit - periodUsed);
  const currentUsage = totalLimit > 0 ? Math.round((periodUsed / totalLimit) * 100) : 0;
  const isCrossMonthRange = getMonthKey(fromDate) !== getMonthKey(toDate);

  function handleCardSettingsSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    updateCreditCardSettings({
      limit: Number(cardLimit),
      dueDay: Number(cardDueDay)
    });
    setSavedSettings(true);
  }

  return (
    <Page title="Cartão de crédito" description="Controle fatura, limite, compras pendentes e evolução dos gastos no cartão.">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Gastos no período"
          value={formatCurrency(periodSpending)}
          description="Compras filtradas por data."
          icon={CreditCard}
          tone="rose"
        />
        {!isCrossMonthRange && (
          <>
            <StatCard
              title="Limite atual"
              value={formatCurrency(availableLimit)}
              description="Limite disponível no filtro."
              icon={Gauge}
              tone="cyan"
            />
            <StatCard
              title="Uso do limite"
              value={`${currentUsage}%`}
              description="Compras filtradas sobre o limite."
              icon={ReceiptText}
              tone="amber"
            />
          </>
        )}
      </div>

      <form onSubmit={handleCardSettingsSubmit} className="glass-card rounded-3xl p-5">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="font-black">Configuração do cartão</h3>
            <p className="mt-1 text-sm text-[var(--muted)]">Defina o limite do cartão de crédito e o vencimento da fatura.</p>
          </div>
          {savedSettings && (
            <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-black text-emerald-300">
              Configuração salva
            </span>
          )}
        </div>

        <div className="grid gap-3 md:grid-cols-[1fr_0.7fr_auto]">
          <label>
            <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Limite do cartão</span>
            <input
              value={cardLimit}
              onChange={(event) => {
                setCardLimit(event.target.value);
                setSavedSettings(false);
              }}
              type="number"
              min="0"
              step="0.01"
              placeholder="0"
              className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.08] px-4 py-3 text-sm outline-none transition focus:border-cyan-400/70"
            />
          </label>

          <label>
            <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Vence dia</span>
            <input
              value={cardDueDay}
              onChange={(event) => {
                setCardDueDay(event.target.value);
                setSavedSettings(false);
              }}
              type="number"
              min="1"
              max="31"
              step="1"
              placeholder="10"
              className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.08] px-4 py-3 text-sm outline-none transition focus:border-cyan-400/70"
            />
          </label>

          <button
            type="submit"
            className="inline-flex h-12 items-center justify-center gap-2 self-end rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-5 text-sm font-black text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5"
          >
            <Save size={18} />
            Salvar
          </button>
        </div>
      </form>

      <DateRangeFilter
        title="Filtro do cartão"
        description="Filtre compras do cartão por data inicial e data final."
        query={query}
        fromDate={fromDate}
        toDate={toDate}
        maxDate={maxDate}
        onQueryChange={setQuery}
        onFromDateChange={setFromDate}
        onToDateChange={setToDate}
        onReset={resetFilters}
      />

      <ChartCard title="Gráfico de gastos no cartão de crédito" description="Evolução de compras conforme o período filtrado.">
        <CreditCardChart transactions={visibleCreditTransactions} fromDate={fromDate} toDate={toDate} />
      </ChartCard>

      <TransactionsTable transactions={visibleCreditTransactions} showCreditCardPaymentsAsPositive />
    </Page>
  );
}
