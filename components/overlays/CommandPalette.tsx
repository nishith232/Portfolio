"use client";

import {
  ArrowUpRight,
  Briefcase,
  CornerDownLeft,
  Copy,
  FileText,
  FolderGit2,
  Hash,
  Mail,
  Search,
  SunMoon,
  Terminal as TerminalIcon,
} from "lucide-react";
import { useMemo, useRef, useState, type ComponentType } from "react";
import { site, profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { socialHref } from "@/data/socials";
import { navItems, scrollToSection } from "@/lib/nav";
import { toggleTheme } from "../ThemeToggle";
import { GitHubIcon, LinkedInIcon } from "../ui/Icons";
import { Dialog } from "./Dialog";
import { useOverlay } from "./OverlayProvider";

type Cmd = {
  id: string;
  group: "Navigate" | "Projects" | "Links" | "Actions";
  label: string;
  hint?: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  run: () => void;
  keywords?: string;
};

export default function CommandPalette({ onClose }: { onClose: () => void }) {
  const { openProject, openTerminal } = useOverlay();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  const commands = useMemo<Cmd[]>(() => {
    const go = (id: string) => () => {
      onClose();
      requestAnimationFrame(() => scrollToSection(id));
    };
    const ext = (href: string) => () => {
      window.open(href, "_blank", "noopener,noreferrer");
      onClose();
    };
    return [
      ...navItems.map<Cmd>((n) => ({ id: n.id, group: "Navigate", label: n.label, icon: Hash, run: go(n.id) })),
      { id: "resume", group: "Links", label: "Resume", hint: "view", icon: FileText, run: ext("/resume") },
      { id: "resume-pdf", group: "Links", label: "Download resume (PDF)", icon: FileText, run: ext(site.resumePdf), keywords: "cv" },
      { id: "github", group: "Links", label: "GitHub", icon: GitHubIcon, run: ext(socialHref("github")) },
      { id: "linkedin", group: "Links", label: "LinkedIn", icon: LinkedInIcon, run: ext(socialHref("linkedin")) },
      { id: "email", group: "Links", label: "Email", hint: profile.email, icon: Mail, run: ext(socialHref("email")), keywords: "contact mail" },
      ...projects.map<Cmd>((p) => ({
        id: `p-${p.slug}`,
        group: "Projects",
        label: p.title,
        hint: p.code,
        icon: p.featured ? Briefcase : FolderGit2,
        keywords: p.technologies.join(" ") + " " + p.categories.join(" "),
        run: () => openProject(p.slug),
      })),
      {
        id: "copy-email",
        group: "Actions",
        label: "Copy email address",
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText(profile.email);
          onClose();
        },
      },
      { id: "theme", group: "Actions", label: "Toggle theme", icon: SunMoon, run: () => { toggleTheme(); onClose(); } },
      { id: "terminal", group: "Actions", label: "Open terminal", icon: TerminalIcon, run: openTerminal, keywords: "shell cli" },
    ];
  }, [onClose, openProject, openTerminal]);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return commands;
    return commands.filter((c) => `${c.label} ${c.group} ${c.keywords ?? ""}`.toLowerCase().includes(s));
  }, [q, commands]);

  const idx = Math.min(active, Math.max(results.length - 1, 0));

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (i + 1) % Math.max(results.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (i - 1 + results.length) % Math.max(results.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      results[idx]?.run();
    }
  };

  let lastGroup = "";
  return (
    <Dialog
      label="Command palette"
      onClose={onClose}
      initialFocus={input}
      panelClassName="flex min-h-full items-start justify-center px-3 pt-[12vh] sm:px-4"
    >
      <div className="card w-full max-w-xl overflow-hidden" onKeyDown={onKey}>
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search size={16} className="text-muted" aria-hidden />
          <input
            ref={input}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            placeholder="Jump to a section, project or link…"
            className="h-12 w-full bg-transparent text-[15px] outline-none placeholder:text-faint focus-visible:outline-none"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={results[idx] ? `cmd-${results[idx].id}` : undefined}
            aria-label="Search commands"
          />
          <kbd className="mono-label rounded border border-line px-1.5">esc</kbd>
        </div>
        <ul id="palette-list" role="listbox" className="max-h-[min(60vh,420px)] overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted">No matches.</li>}
          {results.map((c, i) => {
            const header = c.group !== lastGroup;
            lastGroup = c.group;
            const Icon = c.icon;
            return (
              <li key={c.id} role="presentation">
                {header && <p className="mono-label px-3 pb-1 pt-3">{c.group}</p>}
                <div
                  id={`cmd-${c.id}`}
                  role="option"
                  aria-selected={i === idx}
                  onMouseMove={() => setActive(i)}
                  onClick={c.run}
                  className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm aria-selected:bg-elev"
                >
                  <span className="text-faint">{">"}</span>
                  <Icon size={15} className="shrink-0 text-muted" />
                  <span className="min-w-0 flex-1 truncate">{c.label}</span>
                  {c.hint && <span className="hidden truncate font-mono text-[11px] text-faint sm:inline">{c.hint}</span>}
                  {c.group === "Links" && <ArrowUpRight size={13} className="text-faint" aria-hidden />}
                  {i === idx && <CornerDownLeft size={13} className="text-faint" aria-hidden />}
                </div>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-[11px] text-faint">
          <span>↑↓ navigate · ↵ open</span>
          <span>{site.brand}</span>
        </div>
      </div>
    </Dialog>
  );
}
