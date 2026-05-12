import { CalendarDays, RotateCcw, Search } from "lucide-react";
import type { PaymentMethod } from "../../types/finance";

interface PaymentMethodOption {
  label: string;
  value: PaymentMethod;
}

interface DateRangeFilterProps {
  title: string;
  description: string;
  query: string;
  paymentMethod?: PaymentMethod | "all";
  paymentMethodOptions?: PaymentMethodOption[];
  fromDate: string;
  toDate: string;
  maxDate: string;
  onQueryChange: (query: string) => void;
  onPaymentMethodChange?: (paymentMethod: PaymentMethod | "all") => void;
  onFromDateChange: (date: string) => void;
  onToDateChange: (date: string) => void;
  onReset: () => void;
}

export function DateRangeFilter({
  title,
  description,
  query,
  paymentMethod = "all",
  paymentMethodOptions,
  fromDate,
  toDate,
  maxDate,
  onQueryChange,
  onPaymentMethodChange,
  onFromDateChange,
  onToDateChange,
  onReset
}: DateRangeFilterProps) {
  const hasPaymentMethodFilter = Boolean(paymentMethodOptions?.length && onPaymentMethodChange);
  const gridColumns = hasPaymentMethodFilter
    ? "xl:grid-cols-[minmax(15rem,1.2fr)_minmax(11rem,0.8fr)_minmax(12.5rem,0.9fr)_minmax(12.5rem,0.9fr)_auto]"
    : "xl:grid-cols-[minmax(15rem,1.2fr)_minmax(12.5rem,0.9fr)_minmax(12.5rem,0.9fr)_auto]";

  return (
    <div className="glass-card flex flex-col gap-4 rounded-3xl p-4 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm font-black">{title}</p>
        <p className="mt-1 text-xs text-[var(--muted)]">{description}</p>
      </div>

      <div className={`grid gap-3 sm:grid-cols-2 ${gridColumns}`}>
        <label className="relative sm:col-span-2 xl:col-span-1">
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Pesquisar</span>
          <Search className="pointer-events-none absolute left-4 top-[2.55rem] text-[var(--muted)]" size={17} />
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Pesquisar por nome..."
            className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.08] py-3 pl-11 pr-4 text-sm outline-none transition focus:border-cyan-400/70"
          />
        </label>

        {hasPaymentMethodFilter && (
          <label className="relative">
            <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Forma</span>
            <select
              value={paymentMethod}
              onChange={(event) => onPaymentMethodChange?.(event.target.value as PaymentMethod | "all")}
              className="h-12 w-full rounded-2xl border border-white/10 bg-[var(--panel-strong)] px-4 py-3 text-sm outline-none transition focus:border-cyan-400/70"
            >
              <option value="all">Todas formas</option>
              {paymentMethodOptions?.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        )}

        <label className="relative min-w-[12.5rem]">
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Desde</span>
          <CalendarDays className="pointer-events-none absolute left-4 top-[2.55rem] text-[var(--muted)]" size={17} />
          <input
            type="date"
            value={fromDate}
            max={toDate || maxDate}
            onChange={(event) => onFromDateChange(event.target.value)}
            className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.08] py-3 pl-11 pr-10 text-sm outline-none transition focus:border-cyan-400/70"
          />
        </label>

        <label className="relative min-w-[12.5rem]">
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Até</span>
          <CalendarDays className="pointer-events-none absolute left-4 top-[2.55rem] text-[var(--muted)]" size={17} />
          <input
            type="date"
            value={toDate}
            min={fromDate}
            max={maxDate}
            onChange={(event) => onToDateChange(event.target.value)}
            className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.08] py-3 pl-11 pr-10 text-sm outline-none transition focus:border-cyan-400/70"
          />
        </label>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex h-12 items-center justify-center gap-2 self-end rounded-2xl border border-white/10 bg-white/[0.08] px-4 text-sm font-black text-[var(--text)] transition hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300"
        >
          <RotateCcw size={16} />
          Resetar
        </button>
      </div>
    </div>
  );
}
