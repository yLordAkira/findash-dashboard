import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface PageProps {
  children: ReactNode;
  title?: string;
  description?: string;
}

export function Page({ children, title, description }: PageProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="space-y-6"
    >
      {(title || description) && (
        <div>
          {title && <h2 className="text-2xl font-black tracking-tight sm:text-3xl">{title}</h2>}
          {description && <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--muted)]">{description}</p>}
        </div>
      )}
      {children}
    </motion.section>
  );
}
