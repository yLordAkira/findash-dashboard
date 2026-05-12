import { motion } from "framer-motion";
import { CalendarDays, Plus } from "lucide-react";
import { FormEvent, useState } from "react";
import { useFinanceStore } from "../../store/financeStore";
import type { PaymentMethod, Transaction, TransactionType } from "../../types/finance";
import { getDateKey, getMonthKey } from "../../utils/format";
import {
  CREDIT_CARD_BILL_CATEGORY,
  getCreditCardDebtDelta,
  isCreditCardBillPayment,
  isCreditCardCharge
} from "../../utils/finance";

interface ScopedTransactionFormProps {
  title: string;
  description: string;
  transactionType: Extract<TransactionType, "income" | "expense" | "saving">;
  categories: string[];
  placeholder: string;
  buttonLabel: string;
  account: string;
}

function getTransactionStatus(date: string) {
  return date > getDateKey() ? "scheduled" : "paid";
}

function getOpenCreditCardInvoice(transactions: Transaction[], toDate: string) {
  const invoiceAmount = transactions
    .filter((transaction) => isCreditCardCharge(transaction) || isCreditCardBillPayment(transaction))
    .filter((transaction) => transaction.date <= toDate)
    .reduce((sum, transaction) => sum + getCreditCardDebtDelta(transaction), 0);

  return Math.max(0, Number(invoiceAmount.toFixed(2)));
}

const paymentMethodOptions: Array<{ label: string; value: PaymentMethod }> = [
  { label: "Pix", value: "pix" },
  { label: "Cartão de débito", value: "debit_card" },
  { label: "Cartão de crédito", value: "credit_card" }
];

export function ScopedTransactionForm({
  title,
  description,
  transactionType,
  categories,
  placeholder,
  buttonLabel,
  account
}: ScopedTransactionFormProps) {
  const addTransaction = useFinanceStore((state) => state.addTransaction);
  const setSelectedMonth = useFinanceStore((state) => state.setSelectedMonth);
  const transactions = useFinanceStore((state) => state.transactions);
  const [transactionTitle, setTransactionTitle] = useState("");
  const [amount, setAmount] = useState("0");
  const [date, setDate] = useState(getDateKey);
  const [category, setCategory] = useState(categories[0]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("pix");
  const [formMessage, setFormMessage] = useState("");
  const isCreditCardBill = transactionType === "expense" && category === CREDIT_CARD_BILL_CATEGORY;
  const currentPaymentOptions = isCreditCardBill
    ? paymentMethodOptions.filter((option) => option.value !== "credit_card")
    : paymentMethodOptions;
  const showPaymentMethod = transactionType === "expense";
  const gridColumns = showPaymentMethod
    ? "xl:grid-cols-[1.2fr_0.7fr_0.8fr_0.8fr_0.8fr_auto]"
    : "xl:grid-cols-[1.2fr_0.7fr_0.8fr_0.8fr_auto]";

  function getCardInvoiceAmount(nextDate = date) {
    return getOpenCreditCardInvoice(transactions, nextDate);
  }

  function fillCreditCardBill(nextDate = date) {
    const invoiceAmount = getCardInvoiceAmount(nextDate);

    setAmount(invoiceAmount > 0 ? invoiceAmount.toFixed(2) : "0");
    setFormMessage(invoiceAmount > 0 ? "" : "Nenhuma fatura em aberto até essa data.");
    setTransactionTitle((currentTitle) =>
      !currentTitle.trim() || currentTitle.startsWith("Pagamento da fatura") ? "Pagamento da fatura" : currentTitle
    );
  }

  function handleCategoryChange(nextCategory: string) {
    setCategory(nextCategory);

    if (nextCategory === CREDIT_CARD_BILL_CATEGORY && paymentMethod === "credit_card") {
      setPaymentMethod("pix");
    }

    if (nextCategory === CREDIT_CARD_BILL_CATEGORY) {
      fillCreditCardBill();
    } else {
      setFormMessage("");
    }
  }

  function handleDateChange(nextDate: string) {
    setDate(nextDate);

    if (isCreditCardBill) {
      fillCreditCardBill(nextDate);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsedAmount = Number(amount);
    const finalTitle = transactionTitle.trim() || (isCreditCardBill ? "Pagamento da fatura" : "");

    if (!finalTitle || !date) {
      setFormMessage("Preencha os dados obrigatórios para adicionar a movimentação.");
      return;
    }

    if (parsedAmount <= 0) {
      setFormMessage(isCreditCardBill ? "Não há valor de fatura para dar baixa nessa data." : "Informe um valor maior que zero.");
      return;
    }

    const isCreditCardExpense = showPaymentMethod && paymentMethod === "credit_card" && !isCreditCardBill;

    addTransaction({
      title: finalTitle,
      amount: parsedAmount,
      type: transactionType,
      category,
      date,
      status: isCreditCardExpense ? "pending" : getTransactionStatus(date),
      paymentMethod: showPaymentMethod ? paymentMethod : undefined,
      account: showPaymentMethod ? (paymentMethod === "pix" ? "Pix" : paymentMethod === "debit_card" ? "Cartão de débito" : "Cartão de crédito") : account
    });

    setSelectedMonth(getMonthKey(date));
    setTransactionTitle("");
    setAmount("0");
    setFormMessage("");
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-5">
      <div className="mb-4">
        <h3 className="text-base font-black">{title}</h3>
        <p className="mt-1 text-xs text-[var(--muted)]">{description}</p>
        {formMessage && (
          <p className="mt-3 rounded-2xl border border-amber-400/25 bg-amber-400/10 px-3 py-2 text-xs font-bold text-amber-200">
            {formMessage}
          </p>
        )}
      </div>

      <div className={`grid gap-3 md:grid-cols-2 ${gridColumns}`}>
        <label>
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">{placeholder}</span>
          <input
            value={transactionTitle}
            onChange={(event) => setTransactionTitle(event.target.value)}
            placeholder="Digite aqui"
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

        <label className="relative">
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Data</span>
          <CalendarDays className="pointer-events-none absolute left-4 top-[2.55rem] text-[var(--muted)]" size={17} />
          <input
            value={date}
            onChange={(event) => handleDateChange(event.target.value)}
            type="date"
            className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.08] py-3 pl-11 pr-4 text-sm outline-none transition focus:border-cyan-400/70"
          />
        </label>

        <label>
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Tipo</span>
          <select
            value={category}
            onChange={(event) => handleCategoryChange(event.target.value)}
            className="h-12 w-full rounded-2xl border border-white/10 bg-[var(--panel-strong)] px-4 py-3 text-sm outline-none transition focus:border-cyan-400/70"
          >
            {categories.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>

        {showPaymentMethod && (
          <label>
            <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Forma de pagamento</span>
            <select
              value={paymentMethod}
              onChange={(event) => setPaymentMethod(event.target.value as PaymentMethod)}
              className="h-12 w-full rounded-2xl border border-white/10 bg-[var(--panel-strong)] px-4 py-3 text-sm outline-none transition focus:border-cyan-400/70"
            >
              {currentPaymentOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        )}

        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex h-12 items-center justify-center gap-2 self-end rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-5 text-sm font-black text-slate-950 shadow-lg shadow-emerald-500/20"
        >
          <Plus size={18} />
          {isCreditCardBill ? "Pagar fatura" : buttonLabel}
        </motion.button>
      </div>
    </form>
  );
}
