import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useFinanceStore } from "../../store/financeStore";
import type { Transaction } from "../../types/finance";
import { formatCompactCurrency, formatCurrency, getCurrentMonthKey } from "../../utils/format";
import { getCreditCardSeries, getCreditCardSeriesByDateRange } from "../../utils/finance";
import { chartColors, getPositiveChartDomain, tooltipStyle } from "./chartTheme";

interface CreditCardChartProps {
  transactions?: Transaction[];
  referenceMonth?: string;
  fromDate?: string;
  toDate?: string;
}

export function CreditCardChart({ transactions: scopedTransactions, referenceMonth, fromDate, toDate }: CreditCardChartProps = {}) {
  const storeTransactions = useFinanceStore((state) => state.transactions);
  const selectedMonth = useFinanceStore((state) => state.selectedMonth);
  const transactions = scopedTransactions ?? storeTransactions;
  const data =
    fromDate && toDate
      ? getCreditCardSeriesByDateRange(transactions, fromDate, toDate)
      : getCreditCardSeries(transactions, referenceMonth ?? (selectedMonth || getCurrentMonthKey()));
  const creditDomain = getPositiveChartDomain(data.map((item) => item.valor));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="creditGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={chartColors.rose} stopOpacity={0.42} />
            <stop offset="95%" stopColor={chartColors.rose} stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" />
        <XAxis dataKey="week" stroke="var(--muted)" fontSize={12} tickLine={false} axisLine={false} minTickGap={10} />
        <YAxis
          stroke="var(--muted)"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => formatCompactCurrency(Number(value))}
          width={72}
          domain={creditDomain}
        />
        <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={tooltipStyle} />
        <Area type="monotone" dataKey="valor" stroke={chartColors.rose} fill="url(#creditGradient)" strokeWidth={3} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
