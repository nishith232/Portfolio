"use client";

import { Command, Terminal } from "lucide-react";
import { profile, site } from "@/data/profile";
import { useOverlay } from "./overlays/OverlayProvider";

export function Footer() {
  const { openPalette, openTerminal } = useOverlay();
  return (
    <footer className="border-t border-line">
      <div className="container-lab flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg">{site.signature}</p>
          <p className="mt-2 text-xs text-muted">
            © {new Date().getFullYear()} {profile.name} · Hyderabad, India
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={openPalette} className="inline-flex h-9 items-center gap-2 rounded-full border border-line px-3 font-mono text-[11px] text-muted hover:text-fg">
            <Command size={13} /> Commands <kbd className="text-faint">/</kbd>
          </button>
          <button onClick={openTerminal} className="inline-flex h-9 items-center gap-2 rounded-full border border-line px-3 font-mono text-[11px] text-muted hover:text-fg">
            <Terminal size={13} /> Terminal
          </button>
        </div>
      </div>
    </footer>
  );
}
