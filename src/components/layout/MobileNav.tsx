import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { NavLink } from "react-router-dom";
import { mobileNavItems } from "./navItems";

type ScrollHint = "none" | "right" | "left" | "both";

export function MobileNav() {
  const navRef = useRef<HTMLElement>(null);
  const [scrollHint, setScrollHint] = useState<ScrollHint>("right");

  const scrollToTabTop = () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.setTimeout(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    }, 0);
  };

  useEffect(() => {
    const nav = navRef.current;

    if (!nav) {
      return;
    }

    let animationFrame = 0;

    const updateScrollHint = () => {
      const maxScroll = nav.scrollWidth - nav.clientWidth;

      if (maxScroll <= 4) {
        setScrollHint("none");
        return;
      }

      const atStart = nav.scrollLeft <= 4;
      const atEnd = nav.scrollLeft >= maxScroll - 4;

      if (atStart) {
        setScrollHint("right");
        return;
      }

      if (atEnd) {
        setScrollHint("left");
        return;
      }

      setScrollHint("both");
    };

    const scheduleUpdate = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(updateScrollHint);
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(scheduleUpdate) : null;

    resizeObserver?.observe(nav);
    nav.addEventListener("scroll", scheduleUpdate, { passive: true });
    scheduleUpdate();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      resizeObserver?.disconnect();
      nav.removeEventListener("scroll", scheduleUpdate);
    };
  }, []);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[var(--panel-strong)] px-3 py-2 backdrop-blur-2xl lg:hidden">
      <nav
        ref={navRef}
        className="grid auto-cols-[5rem] grid-flow-col gap-1 overflow-x-auto overscroll-x-contain pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {mobileNavItems.map((item) => (
          <NavLink key={item.href} to={item.href} className="min-w-0" onClick={scrollToTabTop}>
            {({ isActive }) => (
              <motion.div
                whileTap={{ scale: 0.94 }}
                className={[
                  "relative flex h-14 flex-col items-center justify-center rounded-2xl px-2 py-2 text-[11px] font-bold transition",
                  isActive ? "text-[var(--text)]" : "text-[var(--muted)]"
                ].join(" ")}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-pill"
                    className="absolute inset-0 rounded-2xl bg-white/10"
                  />
                )}
                <item.icon className="relative" size={19} />
                <span className="relative mt-1 max-w-full truncate">{item.title}</span>
              </motion.div>
            )}
          </NavLink>
        ))}
      </nav>
      {scrollHint !== "none" && (
        <motion.div
          aria-hidden="true"
          initial={{ x: 0, opacity: 0.65 }}
          animate={{
            x:
              scrollHint === "left"
                ? [0, -5, 0]
                : scrollHint === "both"
                  ? [0, 4, 0, -4, 0]
                  : [0, 5, 0],
            opacity: [0.55, 1, 0.55]
          }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          className={[
            "pointer-events-none absolute right-2 top-1/2 flex h-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-[var(--panel-strong)] text-cyan-300 shadow-lg shadow-black/20",
            scrollHint === "both" ? "w-12 gap-0.5" : "w-9"
          ].join(" ")}
        >
          {(scrollHint === "left" || scrollHint === "both") && <ChevronLeft size={17} />}
          {(scrollHint === "right" || scrollHint === "both") && <ChevronRight size={17} />}
        </motion.div>
      )}
    </div>
  );
}
