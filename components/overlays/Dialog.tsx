"use client";

import { motion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Accessible modal built on the native <dialog> element: it renders in the top
 * layer, makes the rest of the page inert (focus trap), closes on Esc and
 * returns focus to the trigger on close.
 */
export function Dialog({
  label,
  onClose,
  children,
  className,
  panelClassName,
  initialFocus,
}: {
  label: string;
  onClose: () => void;
  children: ReactNode;
  className?: string;
  panelClassName?: string;
  initialFocus?: React.RefObject<HTMLElement | null>;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const prev = document.activeElement as HTMLElement | null;
    if (!d.open) d.showModal();
    initialFocus?.current?.focus();
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = overflow;
      if (d.open) d.close();
      prev?.focus?.();
    };
  }, [initialFocus]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={cn(
        "m-0 h-full max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-transparent p-0 text-fg backdrop:bg-black/60 backdrop:backdrop-blur-sm",
        className,
      )}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.985, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className={panelClassName}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {children}
      </motion.div>
    </dialog>
  );
}
