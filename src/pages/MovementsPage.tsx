import { FilterBar } from "../components/forms/FilterBar";
import { EmptyState } from "../components/ui/EmptyState";
import { Page } from "../components/ui/Page";
import { TransactionsTable } from "../components/ui/TransactionsTable";
import { useFinanceMetrics } from "../hooks/useFinanceMetrics";

export function MovementsPage() {
  const { filteredTransactions } = useFinanceMetrics();

  return (
    <Page title="Movimentações" description="Lista completa de transações com filtros por período, operação e tipo.">
      <FilterBar />
      {filteredTransactions.length > 0 ? (
        <TransactionsTable transactions={filteredTransactions} />
      ) : (
        <EmptyState />
      )}
    </Page>
  );
}
