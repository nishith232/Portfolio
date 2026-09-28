"use client";

import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getProject } from "@/data/projects";

const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });
const Terminal = dynamic(() => import("./Terminal"), { ssr: false });
const CaseStudyDialog = dynamic(() => import("./CaseStudyDialog"), { ssr: false });

type Overlay = { kind: "palette" } | { kind: "terminal" } | { kind: "project"; slug: string } | null;

interface OverlayApi {
  openPalette: () => void;
  openTerminal: () => void;
  openProject: (slug: string) => void;
  close: () => void;
}

const Ctx = createContext<OverlayApi | null>(null);
export const useOverlay = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error("useOverlay must be used inside <OverlayProvider>");
  return v;
};

const HASH = "#/project/";

export function OverlayProvider({ children }: { children: ReactNode }) {
  const [overlay, setOverlay] = useState<Overlay>(null);

  const close = useCallback(() => {
    setOverlay((o) => {
      if (o?.kind === "project" && location.hash.startsWith(HASH)) {
        history.replaceState(null, "", location.pathname + location.search);
      }
      return null;
    });
  }, []);

  const api = useMemo<OverlayApi>(
    () => ({
      openPalette: () => setOverlay({ kind: "palette" }),
      openTerminal: () => setOverlay({ kind: "terminal" }),
      openProject: (slug) => {
        if (!getProject(slug)) return;
        history.replaceState(null, "", HASH + slug);
        setOverlay({ kind: "project", slug });
      },
      close,
    }),
    [close],
  );

  // Keyboard: "/" or Ctrl/⌘+K opens the command palette.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOverlay((o) => (o?.kind === "palette" ? null : { kind: "palette" }));
      } else if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setOverlay((o) => o ?? { kind: "palette" });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Deep links: /#/project/<slug> opens that case study.
  useEffect(() => {
    const sync = () => {
      if (location.hash.startsWith(HASH)) {
        const slug = decodeURIComponent(location.hash.slice(HASH.length));
        if (getProject(slug)) setOverlay({ kind: "project", slug });
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <Ctx.Provider value={api}>
      {children}
      {overlay?.kind === "palette" && <CommandPalette onClose={close} />}
      {overlay?.kind === "terminal" && <Terminal onClose={close} />}
      {overlay?.kind === "project" && <CaseStudyDialog slug={overlay.slug} onClose={close} />}
    </Ctx.Provider>
  );
}
