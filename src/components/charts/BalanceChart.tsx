import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useFinanceStore } from "../../store/financeStore";
import type { Transaction } from "../../types/finance";
import { formatCompactCurrency, formatCurrency } from "../../utils/format";
import { buildMonthlySeries, getBalanceSeriesByDateRange } from "../../utils/finance";
import { chartColors, getCenteredChartDomain, tooltipStyle } from "./chartTheme";

interface BalanceChartProps {
  transactions?: Transaction[];
  referenceMonth?: string;
  fromDate?: string;
  toDate?: string;
}

export function BalanceChart({ transactions: scopedTransactions, referenceMonth, fromDate, toDate }: BalanceChartProps = {}) {
  const storeTransactions = useFinanceStore((state) => state.transactions);
  const selectedMonth = useFinanceStore((state) => state.selectedMonth);
  const transactions = scopedTransactions ?? storeTransactions;
  const data =
    fromDate && toDate
      ? getBalanceSeriesByDateRange(transactions, fromDate, toDate)
      : buildMonthlySeries(transactions, referenceMonth ?? (selectedMonth || undefined));
  const balanceDomain = getCenteredChartDomain(data.map((item) => item.saldo));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" />
        <XAxis dataKey="month" stroke="var(--muted)" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis
          stroke="var(--muted)"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => formatCompactCurrency(Number(value))}
          width={72}
          domain={balanceDomain}
        />
        <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={tooltipStyle} />
        <Bar dataKey="saldo" radius={[12, 12, 12, 12]}>
          {data.map((item) => (
            <Cell key={item.month} fill={item.saldo >= 0 ? chartColors.emerald : chartColors.rose} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
