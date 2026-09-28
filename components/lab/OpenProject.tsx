"use client";

import type { ReactNode } from "react";
import { useOverlay } from "../overlays/OverlayProvider";

/** A link to the static case-study page that upgrades to the full-screen
 *  dialog when JavaScript is available. */
export function OpenProject({ slug, className, children, label }: { slug: string; className?: string; children: ReactNode; label?: string }) {
  const { openProject } = useOverlay();
  return (
    <a
      href={`/projects/${slug}`}
      aria-label={label}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        openProject(slug);
      }}
    >
      {children}
    </a>
  );
}
