import { useEffect, useMemo } from "react";
import { CalendarDays, RotateCcw, Search } from "lucide-react";
import { getDashboardCategoryOptions } from "../../constants/categories";
import { useFinanceStore } from "../../store/financeStore";
import { getCurrentMonthKey, getCurrentMonthStartKey, getDateKey } from "../../utils/format";

const operationOptions = [
  { value: "Todos", label: "Todas operações" },
  { value: "income", label: "Receitas" },
  { value: "expense", label: "Despesas" },
  { value: "saving", label: "Economia" },
  { value: "credit", label: "Cartão" }
];

export function FilterBar() {
  const {
    transactions,
    selectedFromDate,
    selectedToDate,
    selectedCategory,
    selectedType,
    searchQuery,
    setSelectedMonth,
    setSelectedFromDate,
    setSelectedToDate,
    setSelectedCategory,
    setSelectedType,
    setSearchQuery
  } = useFinanceStore();

  const existingCategories = useMemo(
    () =>
      Array.from(
        new Set(
          transactions
            .filter((transaction) => selectedType !== "Todos" && transaction.type === selectedType)
            .map((transaction) => transaction.category)
        )
      ),
    [transactions, selectedType]
  );
  const categories = useMemo(
    () => getDashboardCategoryOptions(selectedType, existingCategories),
    [selectedType, existingCategories]
  );
  const selectedCategoryValue = categories.includes(selectedCategory) ? selectedCategory : "Todas";
  const showCategoryFilter = selectedType !== "Todos";
  const maxDate = getDateKey();

  useEffect(() => {
    if (!categories.includes(selectedCategory)) {
      setSelectedCategory("Todas");
    }
  }, [categories, selectedCategory, setSelectedCategory]);

  function handleOperationChange(operation: string) {
    setSelectedType(operation);
    setSelectedCategory("Todas");
  }

  function resetFilters() {
    setSearchQuery("");
    setSelectedFromDate(getCurrentMonthStartKey());
    setSelectedToDate(maxDate);
    setSelectedMonth(getCurrentMonthKey());
    setSelectedCategory("Todas");
    setSelectedType("Todos");
  }

  return (
    <div className="glass-card flex flex-col gap-4 rounded-3xl p-4 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm font-black">Filtros inteligentes</p>
        <p className="text-xs text-[var(--muted)]">Refine por busca, período, operação e tipo.</p>
      </div>

      <div
        className={`grid gap-3 sm:grid-cols-2 ${
          showCategoryFilter
            ? "xl:grid-cols-[minmax(14rem,1fr)_minmax(12.5rem,0.85fr)_minmax(12.5rem,0.85fr)_minmax(12rem,0.8fr)_minmax(12rem,0.8fr)_auto]"
            : "xl:grid-cols-[minmax(14rem,1fr)_minmax(12.5rem,0.85fr)_minmax(12.5rem,0.85fr)_minmax(12rem,0.8fr)_auto]"
        }`}
      >
        <label className="relative sm:col-span-2 xl:col-span-1">
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Buscar</span>
          <Search className="pointer-events-none absolute left-4 top-[2.55rem] text-[var(--muted)]" size={17} />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Pesquisar por nome..."
            className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.08] py-3 pl-11 pr-4 text-sm outline-none transition focus:border-cyan-400/70"
          />
        </label>

        <label className="relative min-w-[12.5rem]">
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Desde</span>
          <CalendarDays className="pointer-events-none absolute left-4 top-[2.55rem] text-[var(--muted)]" size={17} />
          <input
            type="date"
            value={selectedFromDate}
            max={selectedToDate || maxDate}
            onChange={(event) => setSelectedFromDate(event.target.value)}
            className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.08] py-3 pl-11 pr-10 text-sm outline-none transition focus:border-cyan-400/70"
          />
        </label>

        <label className="relative min-w-[12.5rem]">
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Até</span>
          <CalendarDays className="pointer-events-none absolute left-4 top-[2.55rem] text-[var(--muted)]" size={17} />
          <input
            type="date"
            value={selectedToDate}
            min={selectedFromDate}
            max={maxDate}
            onChange={(event) => setSelectedToDate(event.target.value)}
            className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.08] py-3 pl-11 pr-10 text-sm outline-none transition focus:border-cyan-400/70"
          />
        </label>

        <label>
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Operação</span>
          <select
            value={selectedType}
            onChange={(event) => handleOperationChange(event.target.value)}
            className="h-12 w-full rounded-2xl border border-white/10 bg-[var(--panel-strong)] px-4 py-3 text-sm outline-none transition focus:border-cyan-400/70"
          >
            {operationOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        {showCategoryFilter && (
          <label>
            <span className="mb-1 block text-xs font-bold text-[var(--muted)]">Tipo</span>
            <select
              value={selectedCategoryValue}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="h-12 w-full rounded-2xl border border-white/10 bg-[var(--panel-strong)] px-4 py-3 text-sm outline-none transition focus:border-cyan-400/70"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === "Todas" ? "Todos tipos" : category}
                </option>
              ))}
            </select>
          </label>
        )}

        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex h-12 items-center justify-center gap-2 self-end rounded-2xl border border-white/10 bg-white/[0.08] px-4 text-sm font-black text-[var(--text)] transition hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300"
        >
          <RotateCcw size={16} />
          Resetar
        </button>
      </div>
    </div>
  );
}
