import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface ChartCardProps {
  title: string;
  description?: string;
  children: ReactNode;
  action?: ReactNode;
}

export function ChartCard({ title, description, children, action }: ChartCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      className="glass-card rounded-3xl p-5"
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-black tracking-tight">{title}</h3>
          {description && <p className="mt-1 text-xs leading-5 text-[var(--muted)]">{description}</p>}
        </div>
        {action}
      </div>
      <div className="h-[280px] w-full">{children}</div>
    </motion.article>
  );
}
