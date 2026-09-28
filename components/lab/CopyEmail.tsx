"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          location.href = `mailto:${email}`;
        }
      }}
      className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-5 font-mono text-[13px] hover:bg-elev"
      aria-live="polite"
    >
      {copied ? <Check size={15} className="text-ok" /> : <Copy size={15} />}
      {copied ? "Copied" : email}
    </button>
  );
}
