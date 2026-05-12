import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useFinanceStore } from "../../store/financeStore";

export function ThemeToggle() {
  const theme = useFinanceStore((state) => state.theme);
  const toggleTheme = useFinanceStore((state) => state.toggleTheme);
  const isDark = theme === "dark";

  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      aria-label="Alternar tema"
      className="flex h-11 items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.08] px-3 text-sm font-bold text-[var(--text)]"
    >
      {isDark ? <Moon size={18} /> : <Sun size={18} />}
      <span className="hidden sm:inline">{isDark ? "Dark" : "Light"}</span>
    </motion.button>
  );
}
