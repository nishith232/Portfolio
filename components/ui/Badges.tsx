import type { Domain, HackathonStatus, ProjectStatus } from "@/data/types";
import { cn } from "@/lib/utils";

export const domainColor: Record<Domain, string> = {
  signal: "var(--signal)",
  logic: "var(--logic)",
  bridge: "var(--bridge)",
};

export const domainLabel: Record<Domain, string> = {
  signal: "Electronics",
  logic: "Computing",
  bridge: "Cross-domain",
};

export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-line bg-elev/60 px-2.5 py-0.5 font-mono text-[11px] tracking-wide text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function DomainDot({ domain, className }: { domain: Domain; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("inline-block size-1.5 shrink-0 rounded-full", className)}
      style={{ background: domainColor[domain], boxShadow: `0 0 10px ${domainColor[domain]}` }}
    />
  );
}

const hackColor: Record<HackathonStatus, string> = {
  WINNER: "var(--ok)",
  "RUNNER-UP": "var(--bridge)",
  PARTICIPANT: "var(--muted)",
  ONGOING: "var(--warn)",
};

const projColor: Record<ProjectStatus, [string, string]> = {
  ongoing: ["Ongoing", "var(--warn)"],
  completed: ["Built", "var(--ok)"],
  "details-pending": ["Details soon", "var(--faint)"],
};

export function StatusBadge({ status }: { status: HackathonStatus | ProjectStatus }) {
  const [label, color] =
    status in hackColor ? [status, hackColor[status as HackathonStatus]] : projColor[status as ProjectStatus];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em]"
      style={{ color, borderColor: `color-mix(in oklab, ${color} 40%, transparent)` }}
    >
      <span className="size-1.5 rounded-full" style={{ background: color }} aria-hidden />
      {label}
    </span>
  );
}
