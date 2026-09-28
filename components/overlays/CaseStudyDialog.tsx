"use client";

import { ArrowLeft, ArrowRight, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { getProject, projects } from "@/data/projects";
import { CaseStudy } from "../lab/CaseStudy";
import { Dialog } from "./Dialog";
import { useOverlay } from "./OverlayProvider";

export default function CaseStudyDialog({ slug, onClose }: { slug: string; onClose: () => void }) {
  const { openProject } = useOverlay();
  const closeBtn = useRef<HTMLButtonElement>(null);
  const project = getProject(slug);
  useEffect(() => {
    closeBtn.current?.closest("dialog")?.scrollTo({ top: 0 });
  }, [slug]);
  if (!project) return null;
  const i = projects.indexOf(project);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  return (
    <Dialog label={`${project.title} case study`} onClose={onClose} initialFocus={closeBtn} panelClassName="min-h-full">
      <div className="blueprint min-h-dvh bg-bg">
        <div className="sticky top-0 z-10 border-b border-line bg-bg/85 backdrop-blur-md">
          <div className="container-lab flex h-14 items-center justify-between gap-4">
            <span className="mono-label truncate">Case study · {project.code}</span>
            <div className="flex items-center gap-1">
              <Link href={`/projects/${project.slug}`} className="mono-label hidden rounded px-2 py-1 hover:text-fg sm:inline">
                Permalink
              </Link>
              <button ref={closeBtn} onClick={onClose} aria-label="Close case study" className="grid size-9 place-items-center rounded-full border border-line text-muted hover:text-fg">
                <X size={16} />
              </button>
            </div>
          </div>
        </div>
        <div className="container-lab py-10 sm:py-16">
          <CaseStudy key={slug} project={project} />
          <nav aria-label="More projects" className="mx-auto mt-6 grid max-w-3xl gap-3 border-t border-line pt-6 sm:grid-cols-2">
            <button onClick={() => openProject(prev.slug)} className="card flex items-center gap-3 p-4 text-left text-sm hover:border-line-strong">
              <ArrowLeft size={16} className="shrink-0 text-muted" />
              <span className="min-w-0">
                <span className="mono-label block">Previous</span>
                <span className="block truncate">{prev.title}</span>
              </span>
            </button>
            <button onClick={() => openProject(next.slug)} className="card flex items-center justify-end gap-3 p-4 text-right text-sm hover:border-line-strong">
              <span className="min-w-0">
                <span className="mono-label block">Next</span>
                <span className="block truncate">{next.title}</span>
              </span>
              <ArrowRight size={16} className="shrink-0 text-muted" />
            </button>
          </nav>
        </div>
      </div>
    </Dialog>
  );
}
