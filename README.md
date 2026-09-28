# Nishith.dev — Personal Engineering Lab

Portfolio of **Adapa Nishith Reddy**, an upcoming engineer building across
Electronics, Software, AI and Automation.

Built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4,
Motion and Lucide. The reasoning behind the design is in
[`docs/DESIGN.md`](docs/DESIGN.md).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run start
```

## Edit content: everything lives in `/data`

| File | What it controls |
| --- | --- |
| `profile.ts` | Name, headline, intro, About text, hero facts, **site settings** |
| `projects.ts` | All projects and their ten-part case studies |
| `servicenow.ts` | ServiceNow skills, platform/AI layers, Now Assist demo, 7 risk rules |
| `experience.ts` · `education.ts` | Experience and education timelines |
| `skills.ts` | Skill clusters and the "two tracks" map |
| `certifications.ts` · `achievements.ts` · `hackathons.ts` | Recognition |
| `journey.ts` | Learning journey and the "How I Build" steps |
| `interests.ts` · `hobbies.ts` | Beyond the Resume (exploring now, notebook, interests, hobbies, personality) |
| `socials.ts` | GitHub / LinkedIn / Email |

### Placeholders

Nothing was invented. Any missing fact is written as `[ADD …]` and appears on
the site as a dashed "pending" chip. Search the repo for `[ADD` to find them all.

- Set `site.showPlaceholders = false` in `data/profile.ts` to hide every
  unfinished field at once.
- Personality traits appear only when you set `confirmed: true`.
- Skills link to projects automatically when a project lists the same name in
  `technologies`.

### Settings (`data/profile.ts → site`)

- `url`: your domain (or set the `NEXT_PUBLIC_SITE_URL` env var). It is used for
  the sitemap, canonical URLs and OG tags.
- `showPhone`: show your phone number in the Contact section (it is always on the résumé).

## Résumé

- `/resume` is a text-based résumé generated from `/data`. It stays sharp and
  has Print and PDF buttons.
- `public/Adapa-Nishith-Reddy-Resume.pdf` is generated from that page:

  ```bash
  npm run build && npm run start   # terminal 1
  npm run resume:pdf               # terminal 2
  ```

  If you would rather use your own official résumé, replace that PDF file
  (keep the name, or change `site.resumePdf`).

## Features

- Hero with rotating roles and an interactive ecosystem graph (cursor parallax, signal pulses)
- Featured ServiceNow build: interactive claim lifecycle, Now Assist consistency
  simulator, risk routing, and ServiceNow platform and AI layers
- Project Lab with filters, a full-screen case-study dialog (deep link
  `/#/project/<slug>`) and static pages at `/projects/<slug>`
- Skill ecosystem: click a skill to see where it was used
- Command palette (`/`, `Ctrl K`, `⌘ K`) and an optional terminal (footer → Terminal)
- Dark/light themes (dark by default, no flash), `prefers-reduced-motion` support
- SEO: metadata, OpenGraph and Twitter tags, generated OG image, `sitemap.xml`,
  `robots.txt`, Person JSON-LD

## Deploy

The site works on Vercel with zero config: import the repo and set
`NEXT_PUBLIC_SITE_URL`.
