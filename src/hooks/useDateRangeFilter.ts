import { useMemo, useState } from "react";
import type { PaymentMethod, Transaction } from "../types/finance";
import { getDateKey } from "../utils/format";
import { filterTransactionsByDateRange } from "../utils/finance";

function getCurrentMonthStart(date = getDateKey()) {
  return `${date.slice(0, 7)}-01`;
}

export function useDateRangeFilter(transactions: Transaction[]) {
  const maxDate = getDateKey();
  const [fromDate, setFromDateState] = useState(() => getCurrentMonthStart(maxDate));
  const [toDate, setToDateState] = useState(maxDate);
  const [query, setQuery] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | "all">("all");

  const filteredTransactions = useMemo(
    () =>
      filterTransactionsByDateRange(transactions, {
        fromDate,
        toDate,
        query,
        paymentMethod: paymentMethod === "all" ? undefined : paymentMethod
      }),
    [transactions, fromDate, toDate, query, paymentMethod]
  );

  function setFromDate(nextDate: string) {
    if (!nextDate) return;

    setFromDateState(nextDate);

    if (nextDate > toDate) {
      setToDateState(nextDate);
    }
  }

  function setToDate(nextDate: string) {
    if (!nextDate) return;

    setToDateState(nextDate);

    if (nextDate < fromDate) {
      setFromDateState(nextDate);
    }
  }

  function resetFilters() {
    setFromDateState(getCurrentMonthStart(maxDate));
    setToDateState(maxDate);
    setQuery("");
    setPaymentMethod("all");
  }

  return {
    fromDate,
    toDate,
    query,
    paymentMethod,
    maxDate,
    setFromDate,
    setToDate,
    setQuery,
    setPaymentMethod,
    resetFilters,
    filteredTransactions
  };
}
