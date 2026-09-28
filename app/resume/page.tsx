import { ArrowLeft, Download } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/lab/PrintButton";
import { achievements } from "@/data/achievements";
import { certifications } from "@/data/certifications";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { profile, site } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillClusters } from "@/data/skills";
import { socials } from "@/data/socials";
import { clean, isPending } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${profile.name}, ${profile.identity}.`,
  alternates: { canonical: "/resume" },
};

/** Text-based (never blurry) résumé generated from /data. Placeholders are
 *  always stripped here, whatever the site-wide setting. */
const strip = (s: string) => s.replace(/\s*\[[^\]]+\]\s*/g, " ").trim();

export default function ResumePage() {
  const resumeProjects = projects.filter((p) => p.status !== "details-pending");
  const ece = projects.filter((p) => p.status === "details-pending");

  return (
    <main id="main" className="min-h-dvh bg-elev print:bg-white">
      <div className="sticky top-0 z-10 border-b border-line bg-bg/85 backdrop-blur-md print:hidden">
        <div className="mx-auto flex h-14 max-w-[850px] items-center justify-between gap-3 px-4">
          <Link href="/" className="mono-label inline-flex items-center gap-2 hover:text-fg">
            <ArrowLeft size={13} /> {site.brand}
          </Link>
          <div className="flex gap-2">
            <PrintButton />
            <a href={site.resumePdf} download className="inline-flex h-9 items-center gap-2 rounded-full bg-fg px-4 text-[13px] font-medium text-bg">
              <Download size={14} /> PDF
            </a>
          </div>
        </div>
      </div>

      <article className="mx-auto my-6 max-w-[850px] bg-white px-6 py-10 text-[13.5px] leading-[1.55] text-neutral-800 print:text-[12px] print:leading-[1.45] shadow-xl sm:my-10 sm:px-14 sm:py-14 print:my-0 print:max-w-none print:p-0 print:shadow-none">
        <header className="border-b border-neutral-200 pb-5">
          <h1 className="text-[28px] font-semibold tracking-tight text-neutral-950">{profile.name}</h1>
          <p className="mt-0.5 text-neutral-600">
            {profile.identity} · B.Tech Electronics & Communication Engineering · {profile.statement}
          </p>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12.5px] text-neutral-600">
            <span>{profile.location}</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <span>{profile.phone}</span>
            {socials
              .filter((s) => s.id !== "email")
              .map((s) => (
                <a key={s.id} href={s.href}>
                  {s.handle}
                </a>
              ))}
          </p>
        </header>

        <R title="Education">
          {education.map((e) => (
            <Row key={e.institution} left={`${e.institution} — ${e.qualification}`} right={e.period} sub={`${e.scoreLabel}: ${e.score}`} />
          ))}
        </R>

        <R title="Experience">
          {experience.map((e) => (
            <div key={e.organization}>
              <Row left={`${e.role} (${e.label}) — ${e.organization}`} right={`${e.start} – ${e.end}`} />
              <ul className="mt-1 list-disc pl-5">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </R>

        <R title="Projects">
          {resumeProjects.map((p) => (
            <div key={p.slug} className="break-inside-avoid">
              <Row
                left={p.title + (p.status === "ongoing" ? " (ongoing)" : "")}
                right={p.technologies.filter((t) => !isPending(t)).map(strip).slice(0, 5).join(", ")}
              />
              <p className="text-neutral-700">{strip(p.tagline)}</p>
            </div>
          ))}
          {ece.length > 0 && (
            <p>
              <span className="font-medium text-neutral-900">Electronics / VLSI: </span>
              {ece.map((p) => p.title).join(" · ")}
            </p>
          )}
        </R>

        <R title="Technical skills">
          <dl className="grid gap-1">
            {skillClusters.map((c) => (
              <div key={c.id} className="grid grid-cols-[150px_1fr] gap-3">
                <dt className="font-medium text-neutral-900">{c.title}</dt>
                <dd>{c.skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </R>

        <R title="Certifications">
          <p>{certifications.map((c) => `${strip(c.title)} — ${c.issuer}`).join(" · ")}</p>
        </R>

        <R title="Achievements">
          <ul className="list-disc pl-5">
            {achievements.map((a) => (
              <li key={a.title}>
                {a.title}
                {strip(a.detail) && <span className="text-neutral-600"> — {strip(clean(a.detail))}</span>}
              </li>
            ))}
            <li>Participated in Adobe India Hackathon, Flipkart GRID, Tata Ideathon and TCS CodeVita.</li>
          </ul>
        </R>
      </article>
    </main>
  );
}

function R({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6 print:mt-4">
      <h2 className="mb-2 border-b border-neutral-200 pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">{title}</h2>
      <div className="space-y-2.5">{children}</div>
    </section>
  );
}

function Row({ left, right, sub }: { left: string; right?: string; sub?: string }) {
  return (
    <div>
      <div className="flex flex-col justify-between gap-x-4 sm:flex-row sm:items-baseline print:flex-row">
        <p className="font-medium text-neutral-950">{left}</p>
        {right && <p className="shrink-0 text-[12px] text-neutral-500">{right}</p>}
      </div>
      {sub && <p className="text-neutral-600">{sub}</p>}
    </div>
  );
}
