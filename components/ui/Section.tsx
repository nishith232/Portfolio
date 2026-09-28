import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

/** Standard section shell: numbered spec label, title and optional intro. */
export function Section({
  id,
  index,
  eyebrow,
  title,
  intro,
  children,
  className,
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("relative py-20 sm:py-28", className)}>
      <div className="container-lab">
        <Reveal>
          <div className="mb-10 max-w-3xl sm:mb-14">
            <p className="mono-label flex items-center gap-3">
              <span className="text-fg">{index}</span>
              <span className="h-px w-8 bg-line-strong" aria-hidden />
              {eyebrow}
            </p>
            <h2
              id={`${id}-title`}
              className="mt-4 text-balance text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.035em]"
            >
              {title}
            </h2>
            {intro && <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function Serif({ children }: { children: ReactNode }) {
  return <span className="font-serif font-normal italic tracking-[-0.01em]">{children}</span>;
}
