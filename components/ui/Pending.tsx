import { Fragment } from "react";
import { site } from "@/data/profile";
import { cn, isPending } from "@/lib/utils";

/** Dashed chip that marks content waiting to be filled in. */
export function PendingChip({ children, className }: { children: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-dashed border-line-strong px-1.5 py-px align-baseline font-mono text-[0.72em] tracking-wide text-faint",
        className,
      )}
      title="Placeholder — to be filled in"
    >
      {children.replace(/^\[|\]$/g, "")}
    </span>
  );
}

/**
 * Renders text, turning any "[ADD …]" segments into pending chips.
 * When placeholders are hidden, pure placeholders render nothing and inline
 * ones are stripped.
 */
export function Txt({ children, className }: { children: string; className?: string }) {
  if (isPending(children)) {
    return site.showPlaceholders ? <PendingChip className={className}>{children}</PendingChip> : null;
  }
  const parts = children.split(/(\[[^\]]+\])/g).filter(Boolean);
  return (
    <span className={className}>
      {parts.map((p, i) =>
        /^\[[^\]]+\]$/.test(p) ? (
          site.showPlaceholders ? (
            <Fragment key={i}>
              {" "}
              <PendingChip>{p}</PendingChip>
            </Fragment>
          ) : null
        ) : (
          <Fragment key={i}>{p.trimEnd()}</Fragment>
        ),
      )}
    </span>
  );
}
