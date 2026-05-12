import { motion } from "framer-motion";
import { ArrowDownCircle, ArrowUpCircle, ChevronLeft, ChevronRight, CreditCard, PiggyBank, Trash2 } from "lucide-react";
import { useState } from "react";
import { useFinanceStore } from "../../store/financeStore";
import type { Transaction } from "../../types/finance";
import { formatCurrency, formatDate } from "../../utils/format";
import { getPaymentMethodLabel, getTransactionPaymentMethod, isCreditCardBillPayment } from "../../utils/finance";

interface TransactionsTableProps {
  transactions: Transaction[];
  compact?: boolean;
  hidePaymentSource?: boolean;
  showCreditCardPaymentsAsPositive?: boolean;
}

const typeMap = {
  income: {
    label: "Receita",
    icon: ArrowUpCircle,
    className: "text-emerald-300 bg-emerald-400/10"
  },
  expense: {
    label: "Despesa",
    icon: ArrowDownCircle,
    className: "text-rose-300 bg-rose-400/10"
  },
  credit: {
    label: "Cartão",
    icon: CreditCard,
    className: "text-amber-300 bg-amber-400/10"
  },
  saving: {
    label: "Economia",
    icon: PiggyBank,
    className: "text-violet-300 bg-violet-400/10"
  }
};

const PAGE_SIZE = 20;

export function TransactionsTable({
  transactions,
  compact = false,
  hidePaymentSource = false,
  showCreditCardPaymentsAsPositive = false
}: TransactionsTableProps) {
  const deleteTransaction = useFinanceStore((state) => state.deleteTransaction);
  const [currentPage, setCurrentPage] = useState(1);
  const pageCount = compact ? 1 : Math.max(1, Math.ceil(transactions.length / PAGE_SIZE));
  const activePage = compact ? 1 : Math.min(currentPage, pageCount);
  const pageStart = compact ? 0 : (activePage - 1) * PAGE_SIZE;
  const pageEnd = compact ? 6 : pageStart + PAGE_SIZE;
  const visibleTransactions = transactions.slice(pageStart, pageEnd);
  const hasPagination = !compact && transactions.length > PAGE_SIZE;
  const firstVisibleItem = transactions.length === 0 ? 0 : pageStart + 1;
  const lastVisibleItem = Math.min(pageEnd, transactions.length);

  function handleDelete(transaction: Transaction) {
    const confirmed = window.confirm(`Excluir "${transaction.title}"? Esta ação não pode ser desfeita.`);

    if (confirmed) {
      deleteTransaction(transaction.id);
    }
  }

  return (
    <div className="glass-card overflow-hidden rounded-3xl">
      <div className="border-b border-white/10 p-5">
        <h3 className="font-black">Últimas movimentações</h3>
        <p className="mt-1 text-xs text-[var(--muted)]">Acompanhe entradas, saídas, economia e cartão.</p>
      </div>

      <div className="divide-y divide-white/10">
        {visibleTransactions.length === 0 && (
          <div className="p-6 text-center text-sm text-[var(--muted)]">
            Nenhuma movimentação encontrada.
          </div>
        )}
        {visibleTransactions.map((transaction, index) => {
          const isPositiveCardPayment = showCreditCardPaymentsAsPositive && isCreditCardBillPayment(transaction);
          const meta = isPositiveCardPayment
            ? {
                label: "Pagamento",
                icon: ArrowUpCircle,
                className: "text-emerald-300 bg-emerald-400/10"
              }
            : typeMap[transaction.type];
          const Icon = meta.icon;
          const negative = transaction.type !== "income" && !isPositiveCardPayment;
          const paymentMethodLabel = getPaymentMethodLabel(getTransactionPaymentMethod(transaction));
          const paymentSource = paymentMethodLabel ?? transaction.account ?? "Carteira";

          return (
            <motion.div
              key={transaction.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.035 }}
              className={[
                "grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 p-4 transition hover:bg-white/[0.06] md:gap-6 xl:gap-8",
                hidePaymentSource
                  ? "md:grid-cols-[minmax(16rem,1fr)_8rem_9rem_2.25rem] xl:grid-cols-[minmax(20rem,1fr)_10rem_10rem_2.25rem]"
                  : "md:grid-cols-[minmax(16rem,1fr)_8rem_10rem_9rem_2.25rem] xl:grid-cols-[minmax(20rem,1fr)_10rem_14rem_10rem_2.25rem]"
              ].join(" ")}
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className={`grid h-11 w-11 place-items-center rounded-2xl ${meta.className}`}>
                  <Icon size={19} />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-black">{transaction.title}</p>
                  <p className="truncate text-xs text-[var(--muted)]">{transaction.category} • {formatDate(transaction.date)}</p>
                </div>
              </div>

              <div className="hidden items-center justify-start md:flex">
                <span className="rounded-full border border-white/10 bg-white/[0.08] px-3 py-1 text-xs font-bold">
                  {meta.label}
                </span>
              </div>

              {!hidePaymentSource && (
                <div className="hidden min-w-0 items-center pl-2 text-xs text-[var(--muted)] md:flex xl:pl-4">
                  <span className="truncate">{paymentSource}</span>
                </div>
              )}

              <div className={`min-w-[6.5rem] text-right text-sm font-black md:min-w-0 ${negative ? "text-rose-300" : "text-emerald-300"}`}>
                {negative ? "-" : "+"}
                {formatCurrency(transaction.amount)}
              </div>

              <button
                type="button"
                onClick={() => handleDelete(transaction)}
                aria-label={`Excluir ${transaction.title}`}
                title="Excluir movimentação"
                className="grid h-9 w-9 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-[var(--muted)] transition hover:border-rose-400/40 hover:bg-rose-400/10 hover:text-rose-300"
              >
                <Trash2 size={16} />
              </button>
            </motion.div>
          );
        })}
      </div>

      {hasPagination && (
        <div className="flex flex-col gap-3 border-t border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold text-[var(--muted)]">
            Mostrando {firstVisibleItem}-{lastVisibleItem} de {transactions.length} movimentações
          </p>
          <div className="flex items-center justify-between gap-2 sm:justify-end">
            <button
              type="button"
              onClick={() => setCurrentPage(Math.max(1, activePage - 1))}
              disabled={activePage === 1}
              className="inline-flex h-10 items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.06] px-3 text-xs font-black text-[var(--text)] transition hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={15} />
              Anterior
            </button>

            <span className="min-w-[6.5rem] text-center text-xs font-black text-[var(--muted)]">
              Página {activePage} de {pageCount}
            </span>

            <button
              type="button"
              onClick={() => setCurrentPage(Math.min(pageCount, activePage + 1))}
              disabled={activePage === pageCount}
              className="inline-flex h-10 items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.06] px-3 text-xs font-black text-[var(--text)] transition hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Próxima
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
