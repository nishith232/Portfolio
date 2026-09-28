"use client";

import { useId, useState } from "react";
import type { Architecture, FlowNode } from "@/data/types";
import { cn } from "@/lib/utils";
import { Txt } from "../ui/Pending";

const toneClass: Record<NonNullable<FlowNode["tone"]>, string> = {
  default: "",
  accent: "border-bridge/50 text-fg",
  ai: "border-logic/50",
  human: "border-signal/50",
  ok: "border-ok/50",
  warn: "border-warn/50",
};
const toneDot: Record<NonNullable<FlowNode["tone"]>, string> = {
  default: "var(--faint)",
  accent: "var(--bridge)",
  ai: "var(--logic)",
  human: "var(--signal)",
  ok: "var(--ok)",
  warn: "var(--warn)",
};

/**
 * Data-driven architecture diagram. Stages flow top→bottom on mobile and
 * left→right from `lg` when `horizontal` is set. Nodes are buttons that reveal
 * their role in a shared detail panel (keyboard + touch friendly).
 */
export function FlowDiagram({
  arch,
  horizontal = false,
  compact = false,
}: {
  arch: Architecture;
  horizontal?: boolean;
  compact?: boolean;
}) {
  const all = arch.stages.flat();
  const withDetail = all.filter((n) => n.detail);
  const [active, setActive] = useState<string | null>(withDetail[0]?.id ?? null);
  const current = all.find((n) => n.id === active);
  const uid = useId();

  return (
    <div>
      <ol
        className={cn(
          "flex flex-col items-stretch",
          horizontal && "lg:flex-row lg:items-center lg:overflow-x-auto lg:pb-2",
        )}
        aria-label={arch.title ?? "Architecture"}
      >
        {arch.stages.map((stage, si) => (
          <li key={si} className={cn("flex flex-col items-stretch", horizontal && "lg:flex-row lg:items-center")}>
            {si > 0 && <Connector horizontal={horizontal} />}
            <div className={cn("flex flex-wrap justify-center gap-2", horizontal && "lg:flex-col lg:flex-nowrap")}>
              {stage.map((n) => {
                const tone = n.tone ?? "default";
                const on = active === n.id;
                return (
                  <button
                    key={n.id}
                    type="button"
                    onMouseEnter={() => n.detail && setActive(n.id)}
                    onFocus={() => n.detail && setActive(n.id)}
                    onClick={() => n.detail && setActive(n.id)}
                    aria-describedby={on && n.detail ? `${uid}-detail` : undefined}
                    aria-pressed={n.detail ? on : undefined}
                    className={cn(
                      "group flex items-center gap-2 rounded-lg border border-line bg-surface px-3 text-left text-[13px] text-muted transition-colors",
                      compact ? "py-1.5" : "py-2",
                      n.detail ? "cursor-pointer hover:border-line-strong hover:text-fg" : "cursor-default",
                      toneClass[tone],
                      on && "border-line-strong bg-elev text-fg",
                      horizontal && "lg:whitespace-nowrap",
                    )}
                  >
                    <span
                      className="size-1.5 shrink-0 rounded-full"
                      style={{ background: toneDot[tone] }}
                      aria-hidden
                    />
                    <Txt>{n.label}</Txt>
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ol>
      {withDetail.length > 0 && (
        <p
          id={`${uid}-detail`}
          aria-live="polite"
          className="mt-4 min-h-[3rem] rounded-lg border border-dashed border-line px-4 py-3 text-sm text-muted"
        >
          {current?.detail ? (
            <>
              <span className="mono-label mr-2 text-fg">{current.label}</span>
              <Txt>{current.detail}</Txt>
            </>
          ) : (
            "Select a stage."
          )}
        </p>
      )}
    </div>
  );
}

function Connector({ horizontal }: { horizontal: boolean }) {
  return (
    <span aria-hidden className={cn("relative mx-auto block h-5 w-px bg-line-strong", horizontal && "lg:mx-1 lg:h-px lg:w-6")}>
      <span
        className={cn(
          "absolute -bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 rotate-45 border-b border-r border-line-strong",
          horizontal && "lg:-right-0.5 lg:bottom-auto lg:left-auto lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-0 lg:-rotate-45",
        )}
      />
    </span>
  );
}
