# Design Document — "Personal Engineering Lab"

Written before any UI code. It explains the decisions behind the site so
they can be changed deliberately later.

---

## 0. Brand thesis

> **Engineering across the stack — from signal to system.**

Nishith's profile has two equal halves:

| Signal side (Electronics) | Logic side (Computer Science) |
| --- | --- |
| Digital design, VLSI, RTL, Cadence, MATLAB | Programming, DSA, software, full-stack |
| Embedded systems, ESP32, IoT | AI/ML, data, cloud |
| Communication systems (5G polar codes) | Automation, ServiceNow, enterprise platforms |

The brand does not rank these halves. It shows the **bridge** between
them, meaning the places where a hardware-aware engineer builds software and a
software engineer understands the hardware.

Hero line: **"Engineering across the stack — from signal to system."**
Supporting line: *Building across Electronics, Software, AI & Automation.*

"Signal" stands for ECE, "system" for software and enterprise platforms, and
"across" makes the point that neither side is secondary.

Signature: **ENGINEERING THE NEXT THING.** It appears in the footer and the
OG image.

---

## 1. Information architecture

The order follows the recruiter timeline in the brief (5s / 15s / 30s / 1m / 2m):

| Time | What the visitor learns | Section |
| --- | --- | --- |
| 0–5s | Name, "Upcoming Engineer", both domains | Hero |
| 5–15s | ECE + CS profile, CGPA, facts | Hero facts strip, About |
| 15–30s | Strongest project | Featured: Insurance Claim Processing Hub (ServiceNow + Now Assist) |
| 30–60s | All projects, experience | Project Lab, Experience |
| 1–2m | Skills and breadth | Skills Ecosystem, How I Build, Journey + Education |
| 2m+ | Proof and personality | Achievements, Hackathons, Certifications, Beyond the Resume |
| Always | Resume / contact | Nav "Resume", hero CTAs, command palette, contact |

## 2. Site map

```
/                         single-page workspace
  #top                    Hero + ecosystem graph
  #about                  About + "Two tracks" domain map
  #featured               Insurance Claim Processing Hub (ServiceNow showcase)
     · interactive architecture
     · Now Assist consistency-check simulator
     · risk → band → fast-track / human review
     · ServiceNow skills + platform / AI layer architecture
  #experience             AI/ML Internship — Edunet Foundation
  #projects               Project Lab (filters → full-screen case study)
  #skills                 Skill ecosystem (click skill → where it was used)
  #process                How I Build (7 steps)
  #journey                Learning journey + education timeline
  #achievements           Achievements + hackathons (status labels)
  #certifications         Certifications
  #beyond                 Beyond the Resume (exploring now, ideas, interests,
                          hobbies, personality — editable placeholders)
  #contact                Contact CTA
/projects/[slug]          Static, indexable case-study page per project
/resume                   Clean HTML resume viewer (print / download PDF)
/sitemap.xml /robots.txt /opengraph-image
```

Overlays (reachable from anywhere): **Command palette** (`/`, `Ctrl K`,
`⌘ K`), **Terminal** (optional; not required for any task), **Case study**
(full-screen dialog, deep link `#/project/<slug>`).

## 3. Design direction

A **quiet lab bench**, not a hacker terminal:

- A thin 1px **blueprint grid** that fades out at the edges, like engineering paper.
- **Circuit-trace connectors** between steps (timelines, flows, architecture).
  Signal pulses run along them only when motion is allowed.
- **System cards** with a mono "spec header" (`PRJ-01 · SERVICENOW · ONGOING`),
  in the style of datasheets and lab notebooks.
- Colour is kept for meaning. The UI works in grayscale, and accents only
  encode *domain* and *status*.
- Placeholders such as `[ADD DETAILS]` are designed as dashed "pending" chips,
  so an incomplete fact reads as honest rather than broken. They can all be
  hidden with one flag (`site.showPlaceholders`).

## 4. Typography

| Role | Font | Use |
| --- | --- | --- |
| Display / UI | **Geist** (variable) | Headings (tight tracking, -0.03em), body |
| Technical | **Geist Mono** | Spec labels, tags, terminal, numbers |
| Human accent | **Instrument Serif** italic | Only a few words per page ("meaningful", "next") |

Scale (fluid, `clamp`): display 44→96px · h2 32→52px · h3 20→24px ·
body 16–17px / 1.65 · mono labels 11–12px uppercase, +0.08em.

## 5. Colour system

The same tokens are used in both themes. Dark is the default.

| Token | Dark | Light | Meaning |
| --- | --- | --- | --- |
| `--bg` | `#08090B` | `#F7F7F5` | canvas |
| `--surface` | `#0F1114` | `#FFFFFF` | cards |
| `--elev` | `#15181C` | `#F0F0EC` | hover / inset |
| `--line` | white 8% | black 9% | borders, grid |
| `--fg` | `#EDEEF0` | `#0B0C0E` | primary text |
| `--muted` | `#8B9099` | `#5C616B` | secondary text |
| `--signal` | `#3FD4C8` | `#0E8F86` | **Electronics** domain (cyan) |
| `--logic` | `#A18BFF` | `#6B4FE0` | **Computing** domain (violet) |
| `--bridge` | `#4D8DFF` | `#2663EB` | Overlap / automation / primary accent |
| `--ok` `--warn` `--risk` | green / amber / red | | status only |

Every text pairing was chosen for ≥ 4.5:1 contrast (muted on bg ≈ 6:1 dark,
≈ 6.3:1 light).

## 6. Component architecture

```
app/
  layout.tsx            fonts, theme bootstrap, metadata, JSON-LD
  page.tsx              composes sections (server component)
  projects/[slug]       static case studies (generateStaticParams)
  resume/               resume viewer
  sitemap.ts robots.ts opengraph-image.tsx
components/
  ui/                   primitives: Section, Reveal, Tag, Pending, MagneticLink,
                        SpecLabel, StatusBadge, Icons (brand SVGs)
  sections/             one file per section, content comes from /data
  lab/                  interactive systems: EcosystemGraph, FlowDiagram,
                        ConsistencyDemo, RiskPipeline, ProjectLab, CaseStudy,
                        SkillEcosystem, TwoTracks
  overlays/             CommandPalette, Terminal, CaseStudyDialog, OverlayProvider
  Nav.tsx Footer.tsx ThemeToggle.tsx ScrollProgress.tsx
data/                   ALL content (profile, projects, skills, …)
lib/                    helpers (cn, skill→project index, placeholders)
```

Rules:
- Components never hardcode portfolio facts; they read from `/data`.
- Sections are server components. Only interactive parts are client islands.
- Heavy overlays (terminal, palette, case study) are loaded with `next/dynamic`
  on first use.

## 7. Animation strategy (Motion)

| Interaction | Purpose | Implementation |
| --- | --- | --- |
| Scroll reveal | Pace the reading | `whileInView` fade + 12px rise, once |
| Rotating keywords | Show breadth without a paragraph | `AnimatePresence` vertical slot, 2.4s |
| Ecosystem graph | Shows how the domains connect | SVG; cursor parallax by depth via rAF (no React re-render); hover highlights neighbours |
| Signal pulses | Show that data flows through a system | CSS `stroke-dashoffset`, disabled on reduced motion |
| Project filter | Keep spatial continuity | `layout` + `AnimatePresence popLayout` |
| Case study | Page-like transition | Dialog scales from 0.98 and fades; focus trapped |
| Timeline | Show progression | Trace line draws with `scaleY` on scroll |
| Magnetic CTA | Makes the primary action feel tactile | Pointer offset ≤ 6px, spring back |
| Card spotlight | Cursor feedback | CSS radial gradient following `--mx/--my` |

`MotionConfig reducedMotion="user"`. CSS animations are disabled under
`prefers-reduced-motion`, and smooth scrolling is turned off too.

## 8. Project presentation strategy

- **The featured project is shown in full** (Insurance Claim Processing Hub),
  because it is the strongest, newest and most distinctive (ServiceNow + GenAI
  + human-in-the-loop).
- **Project Lab**: filterable grid (`ALL / SOFTWARE / AI-ML / SERVICENOW /
  ELECTRONICS / IOT / VLSI / DATA / HACKATHONS`). Each card has a spec
  header, a one-line problem, a tech list and a mini architecture strip.
- **Case study** (dialog + static page) always uses the same ten sections:
  01 Overview · 02 Problem · 03 Approach · 04 Architecture · 05 Technologies ·
  06 Implementation · 07 Challenges · 08 Results · 09 Learnings · 10 Future Scope.
  A missing section shows a pending chip and never invented content.
- Architecture is **data** (`stages[][]`) rendered by one `FlowDiagram`.
  Nodes are focusable and reveal their role.

## 9. Responsive strategy

- Mobile-first. Breakpoints are checked at 320 / 375 / 390 / 768 / 1024 / 1440 / 1920.
- `overflow-x: clip` on the root plus `min-w-0` on grid children, so there is no horizontal scroll.
- Flow diagrams are vertical on mobile and horizontal from `lg`.
- Ecosystem graph: full interactive SVG from `md`. On small screens it is a
  compact, tappable version under the hero text.
- Mobile nav: full-screen sheet with large targets (≥ 44px) and numbered links.
- Content width is capped at 1200px, with extra breathing room at 1920px.
