"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { achievements } from "@/data/achievements";
import { certifications } from "@/data/certifications";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { profile, site } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillClusters } from "@/data/skills";
import { socials } from "@/data/socials";
import { clean } from "@/lib/utils";
import { navItems, scrollToSection } from "@/lib/nav";
import { toggleTheme } from "../ThemeToggle";
import { Dialog } from "./Dialog";
import { useOverlay } from "./OverlayProvider";

type Line = { kind: "in" | "out"; body: ReactNode };

const HELP = [
  ["whoami", "who I am"],
  ["about", "a short introduction"],
  ["projects", "list projects"],
  ["open <n|slug>", "open a project case study"],
  ["skills", "skill clusters"],
  ["experience", "work experience"],
  ["education", "education"],
  ["certs", "certifications"],
  ["achievements", "achievements"],
  ["contact", "how to reach me"],
  ["goto <section>", "scroll to a section"],
  ["theme", "toggle light / dark"],
  ["clear", "clear the screen"],
  ["exit", "close the terminal"],
];

const Dim = ({ children }: { children: ReactNode }) => <span className="text-faint">{children}</span>;

export default function Terminal({ onClose }: { onClose: () => void }) {
  const { openProject } = useOverlay();
  const [lines, setLines] = useState<Line[]>([
    { kind: "out", body: <>Nishith&apos;s workspace. Type <b>help</b> to see commands.</> },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hi, setHi] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => end.current?.scrollIntoView({ block: "end" }), [lines]);

  const run = (raw: string): ReactNode | "clear" | null => {
    const [cmd, ...rest] = raw.trim().split(/\s+/);
    const arg = rest.join(" ");
    switch (cmd?.toLowerCase()) {
      case "":
        return null;
      case "help":
        return (
          <div className="grid grid-cols-[auto_1fr] gap-x-6">
            {HELP.map(([c, d]) => (
              <span key={c} className="contents">
                <span className="text-bridge">{c}</span>
                <Dim>{d}</Dim>
              </span>
            ))}
          </div>
        );
      case "whoami":
        return (
          <>
            <div className="text-fg">{profile.name}</div>
            <div>{profile.identity}</div>
            <Dim>ECE | Software | AI | Automation</Dim>
          </>
        );
      case "about":
        return profile.about.join("\n\n");
      case "projects":
      case "ls":
        return (
          <div>
            {projects.map((p, i) => (
              <div key={p.slug}>
                <Dim>{String(i + 1).padStart(2, "0")}</Dim> {p.title} <Dim>· {p.slug}</Dim>
              </div>
            ))}
            <Dim>→ open &lt;number or slug&gt;</Dim>
          </div>
        );
      case "open": {
        const n = Number(arg);
        const p = Number.isInteger(n) && n > 0 ? projects[n - 1] : projects.find((x) => x.slug === arg);
        if (!p) return `open: no project "${arg}". Try: projects`;
        setTimeout(() => openProject(p.slug), 120);
        return `opening ${p.title}…`;
      }
      case "skills":
        return (
          <div>
            {skillClusters.map((c) => (
              <div key={c.id}>
                <span className="text-bridge">{c.title.padEnd(20, " ")}</span> {c.skills.join(", ")}
              </div>
            ))}
          </div>
        );
      case "experience":
        return experience.map((e) => (
          <div key={e.organization}>
            <div className="text-fg">
              {e.role} · {e.organization} <Dim>({e.label})</Dim>
            </div>
            <Dim>
              {e.start} – {e.end}
            </Dim>
            {e.points.map((p) => (
              <div key={p}>• {p}</div>
            ))}
          </div>
        ));
      case "education":
        return education.map((e) => (
          <div key={e.institution}>
            {e.institution} <Dim>· {e.qualification} · {e.period} · {e.scoreLabel} {e.score}</Dim>
          </div>
        ));
      case "certs":
      case "certifications":
        return certifications.map((c) => <div key={c.title}>✓ {clean(c.title)} <Dim>· {c.issuer}</Dim></div>);
      case "achievements":
        return achievements.map((a) => <div key={a.title}>★ {a.title}</div>);
      case "contact":
        return (
          <div>
            {socials.map((s) => (
              <div key={s.id}>
                <span className="text-bridge">{s.label.padEnd(10, " ")}</span>
                <a className="underline decoration-line-strong underline-offset-2" href={s.href} target="_blank" rel="noreferrer">
                  {s.handle}
                </a>
              </div>
            ))}
            <div>
              <span className="text-bridge">{"Location".padEnd(10, " ")}</span>
              {profile.location}
            </div>
          </div>
        );
      case "goto":
      case "cd": {
        const item = navItems.find((n) => n.id === arg.toLowerCase() || n.label.toLowerCase() === arg.toLowerCase());
        if (!item) return `goto: sections are ${navItems.map((n) => n.id).join(", ")}`;
        onClose();
        requestAnimationFrame(() => scrollToSection(item.id));
        return null;
      }
      case "resume":
        window.open("/resume", "_blank", "noopener");
        return "opening resume…";
      case "theme":
        toggleTheme();
        return "theme toggled.";
      case "clear":
        return "clear";
      case "exit":
        onClose();
        return null;
      case "sudo":
        return "nice try.";
      default:
        return `command not found: ${cmd}. Type help.`;
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const out = run(value);
    if (out === "clear") setLines([]);
    else
      setLines((l) => [
        ...l,
        { kind: "in", body: value },
        ...(out === null ? [] : [{ kind: "out" as const, body: out }]),
      ]);
    if (value.trim()) setHistory((h) => [value, ...h]);
    setHi(-1);
    setValue("");
  };

  return (
    <Dialog
      label="Terminal"
      onClose={onClose}
      initialFocus={input}
      panelClassName="flex min-h-full items-end justify-center p-3 sm:items-center sm:p-6"
    >
      <div className="card flex h-[min(70vh,560px)] w-full max-w-2xl flex-col overflow-hidden font-mono text-[13px]">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <span className="mono-label">~/nishith — zsh</span>
          <button onClick={onClose} aria-label="Close terminal" className="rounded p-1 text-muted hover:text-fg">
            <X size={15} />
          </button>
        </div>
        <div
          className="flex-1 overflow-y-auto whitespace-pre-wrap p-4 leading-relaxed text-muted"
          onClick={() => input.current?.focus()}
          aria-live="polite"
        >
          {lines.map((l, i) =>
            l.kind === "in" ? (
              <div key={i} className="mt-2 text-fg">
                <span className="text-signal">❯</span> {l.body}
              </div>
            ) : (
              <div key={i} className="mt-1">
                {l.body}
              </div>
            ),
          )}
          <form onSubmit={submit} className="mt-2 flex items-center gap-2 text-fg">
            <span className="text-signal" aria-hidden>
              ❯
            </span>
            <input
              ref={input}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "ArrowUp" && history.length) {
                  e.preventDefault();
                  const n = Math.min(hi + 1, history.length - 1);
                  setHi(n);
                  setValue(history[n]);
                } else if (e.key === "ArrowDown") {
                  e.preventDefault();
                  const n = hi - 1;
                  setHi(Math.max(n, -1));
                  setValue(n >= 0 ? history[n] : "");
                }
              }}
              aria-label="Terminal command"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              className="flex-1 bg-transparent outline-none focus-visible:outline-none"
            />
          </form>
          <div ref={end} />
        </div>
        <div className="border-t border-line px-4 py-2 text-[11px] text-faint">
          Optional. Everything here is also on the page. · {site.brand}
        </div>
      </div>
    </Dialog>
  );
}
