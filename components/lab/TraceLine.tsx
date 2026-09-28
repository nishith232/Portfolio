"use client";

import { motion } from "motion/react";

/** Timeline trace that draws itself when the timeline enters the viewport. */
export function TraceLine() {
  return (
    <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-line">
      <motion.span
        className="absolute inset-0 origin-top"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, margin: "0px 0px -20% 0px" }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ background: "linear-gradient(var(--signal), var(--logic), var(--bridge))" }}
      />
    </span>
  );
}
