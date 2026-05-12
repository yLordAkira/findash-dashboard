import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  trend?: string;
  tone?: "emerald" | "cyan" | "rose" | "amber" | "violet";
}

const toneClasses = {
  emerald: "from-emerald-400/24 to-emerald-400/6 text-emerald-300",
  cyan: "from-cyan-400/24 to-cyan-400/6 text-cyan-300",
  rose: "from-rose-400/24 to-rose-400/6 text-rose-300",
  amber: "from-amber-400/24 to-amber-400/6 text-amber-300",
  violet: "from-violet-400/24 to-violet-400/6 text-violet-300"
};

export function StatCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  tone = "emerald"
}: StatCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="glass-card premium-border rounded-3xl p-5"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[var(--muted)]">{title}</p>
          <p className="mt-3 whitespace-nowrap text-2xl font-black tracking-tight tabular-nums sm:text-3xl">{value}</p>
        </div>
        <div
          className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${toneClasses[tone]}`}
        >
          <Icon size={22} strokeWidth={2.2} />
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="text-xs leading-5 text-[var(--muted)]">{description}</p>
        {trend && (
          <span className="rounded-full border border-white/10 bg-white/[0.08] px-3 py-1 text-xs font-bold">
            {trend}
          </span>
        )}
      </div>
    </motion.article>
  );
}
