import { Area, AreaChart, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useFinanceStore } from "../../store/financeStore";
import type { Transaction } from "../../types/finance";
import { formatCompactCurrency, formatCurrency } from "../../utils/format";
import { buildMonthlySeries, getRevenueSeriesByDateRange } from "../../utils/finance";
import { chartColors, getPositiveChartDomain, tooltipStyle } from "./chartTheme";

type RevenueSeriesItem = {
  month: string;
  receitas: number;
};

function getAverageRevenue(data: RevenueSeriesItem[]): number {
  const activeMonths = data.filter((month) => month.receitas > 0);

  if (activeMonths.length === 0) return 0;

  return activeMonths.reduce((total, month) => total + month.receitas, 0) / activeMonths.length;
}

interface RevenueChartProps {
  transactions?: Transaction[];
  referenceMonth?: string;
  fromDate?: string;
  toDate?: string;
}

export function RevenueChart({ transactions: scopedTransactions, referenceMonth, fromDate, toDate }: RevenueChartProps = {}) {
  const storeTransactions = useFinanceStore((state) => state.transactions);
  const selectedMonth = useFinanceStore((state) => state.selectedMonth);
  const transactions = scopedTransactions ?? storeTransactions;
  const data =
    fromDate && toDate
      ? getRevenueSeriesByDateRange(transactions, fromDate, toDate)
      : buildMonthlySeries(transactions, referenceMonth ?? (selectedMonth || undefined));
  const averageRevenue = getAverageRevenue(data);
  const revenueDomain = getPositiveChartDomain(
    [...data.map((month) => month.receitas), averageRevenue * 1.2],
    1000
  );

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={chartColors.emerald} stopOpacity={0.42} />
            <stop offset="95%" stopColor={chartColors.emerald} stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" />
        <XAxis dataKey="month" stroke="var(--muted)" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis
          stroke="var(--muted)"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => formatCompactCurrency(Number(value))}
          width={72}
          domain={revenueDomain}
        />
        <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={tooltipStyle} />
        {averageRevenue > 0 && (
          <ReferenceLine
            y={averageRevenue}
            stroke={chartColors.cyan}
            strokeDasharray="6 6"
            strokeOpacity={0.7}
            label={{
              value: `Média ${formatCurrency(averageRevenue)}`,
              fill: "var(--muted)",
              fontSize: 12,
              position: "insideTopLeft"
            }}
          />
        )}
        <Area type="monotone" dataKey="receitas" stroke={chartColors.emerald} fill="url(#revenueGradient)" strokeWidth={3} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
