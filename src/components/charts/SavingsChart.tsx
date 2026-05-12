import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useFinanceStore } from "../../store/financeStore";
import type { Transaction } from "../../types/finance";
import { formatCompactCurrency, formatCurrency } from "../../utils/format";
import { buildMonthlySeries, getSavingsSeriesByDateRange } from "../../utils/finance";
import { chartColors, getPositiveChartDomain, tooltipStyle } from "./chartTheme";

interface SavingsChartProps {
  transactions?: Transaction[];
  referenceMonth?: string;
  fromDate?: string;
  toDate?: string;
}

export function SavingsChart({ transactions: scopedTransactions, referenceMonth, fromDate, toDate }: SavingsChartProps = {}) {
  const storeTransactions = useFinanceStore((state) => state.transactions);
  const selectedMonth = useFinanceStore((state) => state.selectedMonth);
  const transactions = scopedTransactions ?? storeTransactions;
  const data =
    fromDate && toDate
      ? getSavingsSeriesByDateRange(transactions, fromDate, toDate)
      : buildMonthlySeries(transactions, referenceMonth ?? (selectedMonth || undefined));
  const savingsDomain = getPositiveChartDomain(data.map((item) => item.economia));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" />
        <XAxis dataKey="month" stroke="var(--muted)" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis
          stroke="var(--muted)"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => formatCompactCurrency(Number(value))}
          width={72}
          domain={savingsDomain}
        />
        <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={tooltipStyle} />
        <Line type="monotone" dataKey="economia" stroke={chartColors.emerald} strokeWidth={3} dot={{ r: 5 }} activeDot={{ r: 7 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
