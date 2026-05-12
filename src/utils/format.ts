export const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL"
});

export function formatCurrency(value: number): string {
  return currencyFormatter.format(value);
}

export function formatCompactCurrency(value: number): string {
  const absoluteValue = Math.abs(value);

  if (absoluteValue >= 1000) {
    const compactValue = value / 1000;
    const formattedValue = new Intl.NumberFormat("pt-BR", {
      maximumFractionDigits: compactValue % 1 === 0 ? 0 : 1
    }).format(compactValue);

    return `R$ ${formattedValue} mil`;
  }

  return formatCurrency(value);
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date(`${date}T12:00:00`));
}

export function getMonthKey(date: string): string {
  return date.slice(0, 7);
}

export function getDateKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function getCurrentMonthKey(date = new Date()): string {
  return getDateKey(date).slice(0, 7);
}

export function getCurrentMonthStartKey(date = new Date()): string {
  return `${getCurrentMonthKey(date)}-01`;
}

export function formatMonthLabel(monthKey: string): string {
  const label = new Intl.DateTimeFormat("pt-BR", {
    month: "short"
  }).format(new Date(`${monthKey}-02T12:00:00`));

  return label.replace(".", "");
}
