import { site } from "@/data/profile";

export function cn(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

/** A value like "[ADD DETAILS]" is a placeholder waiting for real content. */
export function isPending(value: string | undefined | null): boolean {
  if (!value) return true;
  const v = value.trim();
  return v.startsWith("[") && v.endsWith("]");
}

/** Strip inline placeholders when placeholders are hidden. */
export function clean(value: string) {
  return site.showPlaceholders ? value : value.replace(/\s*\[[^\]]+\]\s*/g, " ").trim();
}

/** Filter a list, dropping pure placeholders when they are hidden. */
export function visible(list: string[]) {
  return site.showPlaceholders ? list : list.filter((v) => !isPending(v)).map(clean).filter(Boolean);
}

export const isUrl = (v?: string) => !!v && /^(https?:|mailto:)/.test(v);
