import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { useFinanceStore } from "../../store/financeStore";
import type { Transaction } from "../../types/finance";
import { formatCurrency } from "../../utils/format";
import { getExpensesByCategory } from "../../utils/finance";
import { chartColors, tooltipStyle } from "./chartTheme";

const colors = [chartColors.rose, chartColors.amber, chartColors.cyan, chartColors.violet, chartColors.emerald, chartColors.slate];

interface ExpenseCategoryChartProps {
  transactions?: Transaction[];
}

export function ExpenseCategoryChart({ transactions: scopedTransactions }: ExpenseCategoryChartProps = {}) {
  const storeTransactions = useFinanceStore((state) => state.transactions);
  const selectedMonth = useFinanceStore((state) => state.selectedMonth);
  const data = getExpensesByCategory(
    scopedTransactions ?? storeTransactions,
    scopedTransactions ? undefined : selectedMonth || undefined
  );

  if (data.length === 0) {
    return <div className="grid h-full place-items-center text-sm text-[var(--muted)]">Sem despesas neste período.</div>;
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={tooltipStyle} />
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius={64}
          outerRadius={96}
          paddingAngle={5}
          label={({ name }) => name}
          labelLine={false}
        >
          {data.map((entry, index) => (
            <Cell key={entry.name} fill={colors[index % colors.length]} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
}
