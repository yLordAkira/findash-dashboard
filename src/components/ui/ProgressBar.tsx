import { motion } from "framer-motion";

interface ProgressBarProps {
  value: number;
  label?: string;
}

export function ProgressBar({ value, label }: ProgressBarProps) {
  return (
    <div>
      {label && (
        <div className="mb-2 flex items-center justify-between text-xs font-bold text-[var(--muted)]">
          <span>{label}</span>
          <span>{value}%</span>
        </div>
      )}
      <div className="h-3 overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400"
        />
      </div>
    </div>
  );
}
