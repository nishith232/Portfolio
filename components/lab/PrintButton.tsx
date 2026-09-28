"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button onClick={() => window.print()} className="inline-flex h-9 items-center gap-2 rounded-full border border-line px-4 text-[13px] text-muted hover:text-fg">
      <Printer size={14} /> Print
    </button>
  );
}
