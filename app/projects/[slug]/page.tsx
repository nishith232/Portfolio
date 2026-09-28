import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/lab/CaseStudy";
import { getProject, projects } from "@/data/projects";
import { profile } from "@/data/profile";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.tagline,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: `${p.title} · ${profile.name}`, description: p.tagline },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  return (
    <main id="main" className="blueprint min-h-dvh">
      <div className="container-lab py-10 sm:py-16">
        <Link href="/#projects" className="mono-label mb-10 inline-flex items-center gap-2 hover:text-fg">
          <ArrowLeft size={13} /> All projects
        </Link>
        <CaseStudy project={p} />
      </div>
    </main>
  );
}
