/** Single source for section anchors used by the nav, palette and terminal. */
export const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "achievements", label: "Achievements" },
  { id: "certifications", label: "Certifications" },
  { id: "beyond", label: "Beyond" },
  { id: "contact", label: "Contact" },
] as const;

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) {
    location.href = `/#${id}`;
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}
