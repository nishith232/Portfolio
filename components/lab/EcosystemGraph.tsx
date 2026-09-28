"use client";

import { useEffect, useRef, useState } from "react";
import type { Domain } from "@/data/types";
import { domainColor } from "../ui/Badges";

type N = { id: string; label: string; x: number; y: number; d: number; domain: Domain; note: string };

/** The ecosystem: electronics on the left, computing on the right, and the
 *  bridge (cloud, automation, ServiceNow) down the middle. */
const nodes: N[] = [
  { id: "electronics", label: "Electronics", x: 110, y: 110, d: 0.9, domain: "signal", note: "The ECE core: circuits, signals, communication systems." },
  { id: "vlsi", label: "VLSI", x: 58, y: 250, d: 0.5, domain: "signal", note: "Verilog RTL, verification, Cadence Virtuoso, Vivado." },
  { id: "iot", label: "IoT", x: 130, y: 385, d: 0.8, domain: "signal", note: "ESP32 and sensors: embedded meets software." },
  { id: "cloud", label: "Cloud", x: 260, y: 48, d: 0.4, domain: "bridge", note: "AWS Cloud Practitioner: where systems run." },
  { id: "software", label: "Software", x: 410, y: 110, d: 0.9, domain: "logic", note: "Java, Python, C/C++, full-stack JavaScript." },
  { id: "ai", label: "AI / ML", x: 462, y: 250, d: 0.6, domain: "logic", note: "Classification, prediction, Streamlit apps." },
  { id: "data", label: "Data", x: 390, y: 385, d: 0.7, domain: "logic", note: "Cleaning, EDA and feature engineering." },
  { id: "automation", label: "Automation", x: 260, y: 250, d: 1, domain: "bridge", note: "Where hardware, software and data become workflows." },
  { id: "servicenow", label: "ServiceNow", x: 260, y: 455, d: 0.6, domain: "bridge", note: "App Engine, Flow Designer, Now Assist. CSA + CAD." },
];

const edges: [string, string][] = [
  ["electronics", "vlsi"],
  ["electronics", "iot"],
  ["vlsi", "iot"],
  ["electronics", "software"],
  ["electronics", "automation"],
  ["iot", "automation"],
  ["iot", "data"],
  ["software", "ai"],
  ["software", "cloud"],
  ["electronics", "cloud"],
  ["ai", "data"],
  ["software", "automation"],
  ["ai", "automation"],
  ["data", "servicenow"],
  ["automation", "servicenow"],
  ["iot", "servicenow"],
];

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

export function EcosystemGraph() {
  const wrap = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<string, SVGGElement | null>>({});
  const edgeRefs = useRef<(SVGLineElement | null)[]>([]);
  const pulseRefs = useRef<(SVGLineElement | null)[]>([]);
  const [active, setActive] = useState<string | null>(null);

  // Cursor parallax: mutate SVG attributes directly in rAF, no React renders.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      tx = ty = 0;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      const pos: Record<string, [number, number]> = {};
      for (const n of nodes) {
        const x = n.x + cx * n.d * 14;
        const y = n.y + cy * n.d * 14;
        pos[n.id] = [x, y];
        nodeRefs.current[n.id]?.setAttribute("transform", `translate(${x} ${y})`);
      }
      edges.forEach(([a, b], i) => {
        for (const l of [edgeRefs.current[i], pulseRefs.current[i]]) {
          if (!l) continue;
          l.setAttribute("x1", String(pos[a][0]));
          l.setAttribute("y1", String(pos[a][1]));
          l.setAttribute("x2", String(pos[b][0]));
          l.setAttribute("y2", String(pos[b][1]));
        }
      });
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.002 ? requestAnimationFrame(tick) : 0;
    };
    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  const neighbours = new Set(
    active ? edges.flatMap(([a, b]) => (a === active ? [b] : b === active ? [a] : [])).concat(active) : [],
  );
  const current = active ? byId[active] : null;

  return (
    <div ref={wrap} className="relative select-none">
      <svg viewBox="0 0 520 510" className="h-auto w-full overflow-visible" role="group" aria-label="Technical ecosystem: how my domains connect">
        <defs>
          <radialGradient id="eco-glow">
            <stop offset="0" stopColor="var(--bridge)" stopOpacity="0.16" />
            <stop offset="1" stopColor="var(--bridge)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="260" cy="250" r="230" fill="url(#eco-glow)" />
        <circle cx="260" cy="250" r="160" fill="none" stroke="var(--line)" strokeDasharray="2 6" />
        <circle cx="260" cy="250" r="232" fill="none" stroke="var(--line)" />

        {edges.map(([a, b], i) => {
          const on = !active || (neighbours.has(a) && neighbours.has(b) && (a === active || b === active));
          return (
            <g key={i}>
              <line
                ref={(r) => { edgeRefs.current[i] = r; }}
                x1={byId[a].x} y1={byId[a].y} x2={byId[b].x} y2={byId[b].y}
                stroke={on && active ? domainColor[byId[active].domain] : "var(--line-strong)"}
                strokeOpacity={on ? (active ? 0.8 : 0.7) : 0.15}
                strokeWidth={1}
                style={{ transition: "stroke-opacity .3s, stroke .3s" }}
              />
              <line
                ref={(r) => { pulseRefs.current[i] = r; }}
                x1={byId[a].x} y1={byId[a].y} x2={byId[b].x} y2={byId[b].y}
                className="trace-pulse"
                stroke={domainColor[byId[a].domain]}
                strokeWidth={1.5}
                strokeLinecap="round"
                opacity={on ? 0.9 : 0}
                pathLength={200}
                style={{ animationDelay: `${(i * 0.37) % 3.2}s` }}
              />
            </g>
          );
        })}

        {nodes.map((n) => {
          const dim = active && !neighbours.has(n.id);
          const color = domainColor[n.domain];
          const w = n.label.length * 7.2 + 30;
          return (
            <g
              key={n.id}
              ref={(r) => { nodeRefs.current[n.id] = r; }}
              transform={`translate(${n.x} ${n.y})`}
              tabIndex={0}
              role="button"
              aria-label={`${n.label}: ${n.note}`}
              aria-pressed={active === n.id}
              onMouseEnter={() => setActive(n.id)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(n.id)}
              onBlur={() => setActive(null)}
              onClick={() => setActive((a) => (a === n.id ? null : n.id))}
              className="cursor-pointer outline-none [&:focus-visible>rect]:stroke-[var(--bridge)]"
              style={{ opacity: dim ? 0.3 : 1, transition: "opacity .3s" }}
            >
              <rect x={-w / 2} y={-15} width={w} height={30} rx={15} fill="var(--surface)" stroke={active === n.id ? color : "var(--line-strong)"} />
              <circle cx={-w / 2 + 14} cy={0} r={3} fill={color} />
              <text x={-w / 2 + 24} y={4.2} fontSize="12" fill="var(--fg)" fontFamily="var(--font-geist-mono), monospace" letterSpacing="0.02em">
                {n.label}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex min-h-[2.75rem] items-start justify-center px-2 text-center font-mono text-[12px] leading-relaxed text-muted" aria-live="polite">
        {current ? (
          <span>
            <span style={{ color: domainColor[current.domain] }}>{current.label}</span> — {current.note}
          </span>
        ) : (
          <span className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <Legend color="var(--signal)" label="Electronics" />
            <Legend color="var(--logic)" label="Computing" />
            <Legend color="var(--bridge)" label="Where they meet" />
          </span>
        )}
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="size-1.5 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}
