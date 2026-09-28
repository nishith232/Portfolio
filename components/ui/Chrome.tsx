"use client";

import { motion, MotionConfig, useScroll, useSpring } from "motion/react";
import { useEffect, type ReactNode } from "react";

/** App-wide client chrome: reduced-motion config, scroll progress and a single
 *  delegated pointer listener that powers every `.spotlight` card. */
export function Chrome({ children }: { children: ReactNode }) {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(".spotlight");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      {children}
    </MotionConfig>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-px origin-left print:hidden"
      style={{ scaleX, background: "linear-gradient(90deg, var(--signal), var(--bridge), var(--logic))" }}
    />
  );
}
