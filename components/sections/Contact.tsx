import { ArrowUpRight, FileText, Mail, MapPin, Phone } from "lucide-react";
import { profile, site } from "@/data/profile";
import { socials } from "@/data/socials";
import { CopyEmail } from "../lab/CopyEmail";
import { GitHubIcon, LinkedInIcon } from "../ui/Icons";
import { Magnetic } from "../ui/Magnetic";
import { Reveal } from "../ui/Reveal";
import { Serif } from "../ui/Section";

const icon = { github: GitHubIcon, linkedin: LinkedInIcon, email: Mail } as const;

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="blueprint pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000,transparent)]" />
      <div className="container-lab relative">
        <Reveal>
          <p className="mono-label text-center">
            <span className="text-fg">11</span> — Contact
          </p>
          <h2 id="contact-title" className="mx-auto mt-5 max-w-4xl text-balance text-center text-[clamp(2.4rem,7vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
            Let&apos;s build something <Serif>meaningful.</Serif>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-center text-muted">
            I&apos;m looking for internships and engineering roles across software, AI, automation and electronics. Happy to talk about any of them.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
              <a href={`mailto:${profile.email}`} className="inline-flex h-12 items-center gap-2 rounded-full bg-fg px-6 text-sm font-medium text-bg hover:opacity-90">
                <Mail size={16} /> Say hello
              </a>
            </Magnetic>
            <CopyEmail email={profile.email} />
            <a href="/resume" className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-5 text-sm hover:bg-elev">
              <FileText size={15} /> View resume
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <ul className="mx-auto mt-14 grid max-w-4xl gap-3 sm:grid-cols-3">
            {socials.map((s) => {
              const Icon = icon[s.id];
              return (
                <li key={s.id} className="min-w-0">
                  <a
                    href={s.href}
                    target={s.id === "email" ? undefined : "_blank"}
                    rel="noreferrer"
                    className="card spotlight group flex items-center gap-4 p-4 transition-colors hover:border-line-strong"
                  >
                    <Icon width={18} height={18} className="shrink-0 text-muted" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium">{s.label}</span>
                      <span className="block truncate font-mono text-[11px] text-muted">{s.handle}</span>
                    </span>
                    <ArrowUpRight size={15} className="shrink-0 text-faint transition group-hover:text-fg" aria-hidden />
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} aria-hidden /> {profile.location}
            </span>
            {site.showPhone && (
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 hover:text-fg">
                <Phone size={14} aria-hidden /> {profile.phone}
              </a>
            )}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
