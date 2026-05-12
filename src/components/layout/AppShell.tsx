import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { MobileNav } from "./MobileNav";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen overflow-hidden">
      <div className="pointer-events-none fixed inset-0 opacity-50">
        <div className="absolute left-12 top-10 h-48 w-48 rounded-full bg-emerald-400/15 blur-3xl" />
        <div className="absolute right-12 top-24 h-64 w-64 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute bottom-10 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-500/10 blur-3xl" />
      </div>

      <div className="relative grid min-h-screen lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <main className="min-w-0 pb-28 lg:pb-0">
          <Topbar />
          <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-8 px-4 pb-8 pt-4 sm:px-6 lg:px-8">
            {children}
            <Footer />
          </div>
        </main>
      </div>

      <MobileNav />
    </div>
  );
}
