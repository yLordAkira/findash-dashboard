import { motion } from "framer-motion";
import { BellRing, CalendarClock } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useFinanceStore } from "../../store/financeStore";
import { getGoalProgress } from "../../utils/finance";
import { Logo } from "../ui/Logo";
import { navItems } from "./navItems";

function getDeadlineLabel(deadline: string) {
  const today = new Date();
  const deadlineDate = new Date(`${deadline}T12:00:00`);
  const millisecondsPerDay = 24 * 60 * 60 * 1000;
  const days = Math.ceil((deadlineDate.getTime() - today.getTime()) / millisecondsPerDay);

  if (days < 0) return "Prazo vencido";
  if (days === 0) return "Vence hoje";
  if (days === 1) return "Vence amanhã";

  return `${days} dias restantes`;
}

export function Sidebar() {
  const goals = useFinanceStore((state) => state.goals);
  const activeGoals = goals
    .filter((goal) => getGoalProgress(goal) < 100)
    .sort((a, b) => a.deadline.localeCompare(b.deadline));
  const nextGoal = activeGoals[0];
  const nextGoalProgress = nextGoal ? getGoalProgress(nextGoal) : 0;

  return (
    <aside className="hidden min-h-full border-r border-white/10 bg-black/10 px-5 py-6 backdrop-blur-2xl lg:block">
      <div className="sticky top-6">
        <Logo className="mb-8" />

        <nav className="space-y-2">
          {navItems.map((item, index) => (
            <NavLink key={item.href} to={item.href}>
              {({ isActive }) => (
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.035 }}
                  className={[
                    "group relative flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition",
                    isActive
                      ? "bg-white/[0.12] text-[var(--text)]"
                      : "text-[var(--muted)] hover:bg-white/[0.08] hover:text-[var(--text)]"
                  ].join(" ")}
                >
                  {isActive && (
                    <motion.span
                      layoutId="sidebar-indicator"
                      className="absolute inset-y-2 left-0 w-1 rounded-full bg-gradient-to-b from-emerald-400 to-cyan-400"
                    />
                  )}
                  <item.icon size={19} />
                  <span>{item.title}</span>
                </motion.div>
              )}
            </NavLink>
          ))}
        </nav>

        <Link to="/metas" className="premium-border mt-8 block rounded-3xl bg-gradient-to-br from-emerald-400/12 to-cyan-400/10 p-4 transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-cyan-400/10">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-2xl bg-cyan-400/15 text-cyan-300">
                <BellRing size={18} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-black">Metas ativas</p>
                <p className="mt-0.5 text-xs text-[var(--muted)]">
                  {activeGoals.length > 0 ? `${activeGoals.length} em andamento` : "Nenhuma meta ativa"}
                </p>
              </div>
            </div>
            {activeGoals.length > 0 && (
              <span className="rounded-full bg-emerald-400 px-2 py-0.5 text-xs font-black text-slate-950">
                {activeGoals.length}
              </span>
            )}
          </div>

          {nextGoal ? (
            <div className="mt-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-xs font-black">{nextGoal.title}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-[11px] text-[var(--muted)]">
                    <CalendarClock size={12} />
                    <span className="truncate">{getDeadlineLabel(nextGoal.deadline)}</span>
                  </p>
                </div>
                <span className="shrink-0 text-xs font-black text-cyan-300">{nextGoalProgress}%</span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                  style={{ width: `${nextGoalProgress}%` }}
                />
              </div>
            </div>
          ) : (
            <p className="mt-4 text-xs leading-5 text-[var(--muted)]">
              Crie uma meta para acompanhar o progresso por aqui.
            </p>
          )}
        </Link>
      </div>
    </aside>
  );
}
