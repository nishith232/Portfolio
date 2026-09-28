export type SocialId = "github" | "linkedin" | "email";

export const socials: { id: SocialId; label: string; handle: string; href: string }[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "github.com/nishith232",
    href: "https://github.com/nishith232",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "linkedin.com/in/adapa-nishith-reddy-615177285",
    href: "https://linkedin.com/in/adapa-nishith-reddy-615177285/",
  },
  {
    id: "email",
    label: "Email",
    handle: "2320040016ece@gmail.com",
    href: "mailto:2320040016ece@gmail.com",
  },
];

export const socialHref = (id: SocialId) => socials.find((s) => s.id === id)!.href;
