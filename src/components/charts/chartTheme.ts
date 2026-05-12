export const chartColors = {
  emerald: "#34d399",
  cyan: "#38bdf8",
  violet: "#a78bfa",
  rose: "#fb7185",
  amber: "#fbbf24",
  slate: "#94a3b8"
};

export const tooltipStyle = {
  background: "var(--panel-strong)",
  border: "1px solid var(--line)",
  borderRadius: "18px",
  color: "var(--text)",
  boxShadow: "var(--shadow)"
};

function getNiceCeiling(value: number): number {
  if (value <= 0) return 100;

  const exponent = Math.floor(Math.log10(value));
  const base = 10 ** exponent;
  const normalized = value / base;
  const niceSteps = [1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 7.5, 10];
  const niceStep = niceSteps.find((step) => normalized <= step) ?? 10;

  return niceStep * base;
}

export function getPositiveChartDomain(values: number[], fallbackCeiling = 100): [number, number] {
  const highestValue = Math.max(0, ...values);
  const visualCeiling = getNiceCeiling(Math.max(highestValue * 1.25, fallbackCeiling));

  return [0, visualCeiling];
}

export function getCenteredChartDomain(values: number[], fallbackCeiling = 100): [number, number] {
  const largestAbsoluteValue = Math.max(0, ...values.map((value) => Math.abs(value)));
  const visualCeiling = getNiceCeiling(Math.max(largestAbsoluteValue * 1.25, fallbackCeiling));

  return [-visualCeiling, visualCeiling];
}
