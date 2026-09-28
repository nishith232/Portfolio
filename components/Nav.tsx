"use client";

import { AnimatePresence, motion } from "motion/react";
import { Command, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/data/profile";
import { navItems, scrollToSection } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { useOverlay } from "./overlays/OverlayProvider";
import { ThemeToggle } from "./ThemeToggle";

export function Nav() {
  const { openPalette } = useOverlay();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navItems.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => scrollToSection(id));
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background,border-color] duration-300",
        scrolled || open ? "border-b border-line bg-bg/80 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-surface focus:px-3 focus:py-2">
        Skip to content
      </a>
      <nav className="container-lab flex h-16 items-center justify-between gap-4" aria-label="Primary">
        <Link href="/#top" className="flex items-center gap-2 font-mono text-[13px] font-medium tracking-tight">
          <span className="grid size-6 place-items-center rounded-md border border-line-strong text-[10px]" aria-hidden>
            N
          </span>
          {site.brand}
        </Link>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {navItems.map((n) => (
            <li key={n.id}>
              <a
                href={`/#${n.id}`}
                onClick={go(n.id)}
                aria-current={current === n.id ? "location" : undefined}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[13px] text-muted transition-colors hover:text-fg",
                  current === n.id && "bg-elev text-fg",
                )}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openPalette}
            aria-label="Open command palette"
            className="hidden h-9 items-center gap-2 rounded-full border border-line px-3 font-mono text-[11px] text-muted transition hover:border-line-strong hover:text-fg sm:flex"
          >
            <Command size={13} /> K
          </button>
          <Link
            href="/resume"
            className="hidden h-9 items-center rounded-full bg-fg px-4 text-[13px] font-medium text-bg transition hover:opacity-90 sm:inline-flex"
          >
            Resume
          </Link>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-9 place-items-center rounded-full border border-line text-muted xl:hidden"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-bg xl:hidden"
          >
            <ul className="container-lab py-4">
              {navItems.map((n, i) => (
                <li key={n.id} className="border-b border-line">
                  <a href={`/#${n.id}`} onClick={go(n.id)} className="flex items-baseline gap-4 py-4 text-2xl font-medium tracking-tight">
                    <span className="font-mono text-xs text-faint">{String(i + 1).padStart(2, "0")}</span>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="container-lab flex gap-3 pb-10">
              <Link href="/resume" onClick={() => setOpen(false)} className="flex h-11 flex-1 items-center justify-center rounded-full bg-fg text-sm font-medium text-bg">
                View resume
              </Link>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openPalette();
                }}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-line text-sm"
              >
                <Command size={14} /> Commands
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
