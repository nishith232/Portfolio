import { ArrowDownRight, Download, Mail, MapPin } from "lucide-react";
import { profile, site } from "@/data/profile";
import { socialHref } from "@/data/socials";
import { EcosystemGraph } from "../lab/EcosystemGraph";
import { RotatingRoles } from "../lab/RotatingRoles";
import { GitHubIcon, LinkedInIcon } from "../ui/Icons";
import { Magnetic } from "../ui/Magnetic";
import { Reveal } from "../ui/Reveal";
import { Serif } from "../ui/Section";

export function Hero() {
  const [first, ...rest] = profile.name.split(" ");
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24">
      <div
        aria-hidden
        className="blueprint pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_40%,transparent_100%)]"
      />
      <div className="container-lab relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <div className="min-w-0">
          <Reveal>
            <p className="mono-label flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="inline-flex items-center gap-2 text-fg">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-ok opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-ok" />
                </span>
                {profile.identity}
              </span>
              <span className="text-faint">/</span>
              <span className="inline-flex items-center gap-1">
                <MapPin size={11} aria-hidden /> Hyderabad, IN
              </span>
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 id="hero-title" className="mt-6 text-[clamp(2.6rem,8.2vw,5.75rem)] font-semibold uppercase leading-[0.92] tracking-[-0.045em]">
              <span className="block">{first}</span>
              <span className="block text-muted">{rest.join(" ")}</span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-7 max-w-xl text-balance text-[clamp(1.25rem,2.4vw,1.75rem)] font-medium leading-snug tracking-[-0.02em]">
              Engineering across the stack — <Serif>from signal to system.</Serif>
            </p>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-2 font-mono text-sm text-muted">
              <span className="text-faint">~/</span>
              <RotatingRoles roles={profile.rotatingRoles} />
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl leading-relaxed text-muted">{profile.intro}</p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a href="#featured" className="group inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-bg transition hover:opacity-90">
                  Explore my work
                  <ArrowDownRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </Magnetic>
              <a
                href={site.resumePdf}
                download
                className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium transition hover:bg-elev"
              >
                <Download size={15} /> Download resume
              </a>
              <div className="ml-1 flex items-center gap-1">
                {[
                  { href: socialHref("github"), label: "GitHub", Icon: GitHubIcon },
                  { href: socialHref("linkedin"), label: "LinkedIn", Icon: LinkedInIcon },
                  { href: socialHref("email"), label: "Email", Icon: Mail },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    aria-label={label}
                    className="grid size-10 place-items-center rounded-full text-muted transition hover:bg-elev hover:text-fg"
                  >
                    <Icon width={17} height={17} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mx-auto w-full max-w-[520px]">
          <EcosystemGraph />
        </Reveal>
      </div>

      {/* Verified facts only. */}
      <div className="container-lab relative mt-14 lg:mt-20">
        <Reveal delay={0.25}>
          <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line md:grid-cols-4">
            {profile.facts.map((f, i) => (
              <div
                key={f.label}
                className={`bg-surface/60 px-5 py-5 ${i % 2 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
              >
                <dt className="mono-label">{f.label}</dt>
                <dd className="mt-1.5 text-2xl font-semibold tracking-tight">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
