import { AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import { CreditCardPage } from "./pages/CreditCardPage";
import { DashboardPage } from "./pages/DashboardPage";
import { DeveloperPage } from "./pages/DeveloperPage";
import { ExpensesPage } from "./pages/ExpensesPage";
import { GoalsPage } from "./pages/GoalsPage";
import { MovementsPage } from "./pages/MovementsPage";
import { RevenuePage } from "./pages/RevenuePage";
import { SavingsPage } from "./pages/SavingsPage";
import { SettingsPage } from "./pages/SettingsPage";
import { useFinanceStore } from "./store/financeStore";

export default function App() {
  const location = useLocation();
  const theme = useFinanceStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <AppShell>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/receitas" element={<RevenuePage />} />
          <Route path="/despesas" element={<ExpensesPage />} />
          <Route path="/economia" element={<SavingsPage />} />
          <Route path="/cartao" element={<CreditCardPage />} />
          <Route path="/metas" element={<GoalsPage />} />
          <Route path="/movimentacoes" element={<MovementsPage />} />
          <Route path="/sobre" element={<DeveloperPage />} />
          <Route path="/configuracoes" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </AppShell>
  );
}
