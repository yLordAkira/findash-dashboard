import { SearchX } from "lucide-react";

export function EmptyState() {
  return (
    <div className="glass-card grid min-h-[260px] place-items-center rounded-3xl p-8 text-center">
      <div>
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white/[0.08] text-[var(--muted)]">
          <SearchX />
        </div>
        <h3 className="mt-4 font-black">Nenhum resultado encontrado</h3>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Ajuste os filtros ou cadastre uma nova movimentação.
        </p>
      </div>
    </div>
  );
}
