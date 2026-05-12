import { Search, X } from "lucide-react";
import { useFinanceStore } from "../../store/financeStore";
import { Logo } from "../ui/Logo";
import { ThemeToggle } from "../ui/ThemeToggle";

export function Topbar() {
  const searchQuery = useFinanceStore((state) => state.searchQuery);
  const setSearchQuery = useFinanceStore((state) => state.setSearchQuery);

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[var(--bg)]/70 backdrop-blur-2xl">
      <div className="mx-auto flex w-full max-w-[1500px] items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <Logo compact className="lg:hidden" />
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--muted)]">
              FinDash | Finanças pessoais
            </p>
            <h1 className="text-xl font-black tracking-tight sm:text-2xl">Painel financeiro</h1>
          </div>
        </div>

        <div className="hidden min-w-[360px] max-w-xl flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.08] px-4 py-3 md:flex lg:min-w-[460px]">
          <Search size={18} className="text-[var(--muted)]" />
          <input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            aria-label="Buscar movimentações"
            placeholder="Buscar transações, categorias..."
            className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Limpar busca"
              onClick={() => setSearchQuery("")}
              className="grid h-6 w-6 place-items-center rounded-full text-[var(--muted)] transition hover:bg-white/10 hover:text-[var(--text)]"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <ThemeToggle />
      </div>
    </header>
  );
}
