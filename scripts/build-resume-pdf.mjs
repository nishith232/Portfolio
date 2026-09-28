/**
 * Generates public/Adapa-Nishith-Reddy-Resume.pdf from the /resume page, so the
 * PDF is always text-based (crisp, searchable) and in sync with /data.
 *
 * Usage:  npm run build && npm run start   (in one terminal)
 *         npm run resume:pdf               (in another)
 * Options: RESUME_URL (default http://localhost:3000/resume), CHROME_PATH.
 *
 * Prefer your own official résumé? Just replace the PDF in /public.
 */
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const url = process.env.RESUME_URL ?? "http://localhost:3000/resume";
const out = resolve("public/Adapa-Nishith-Reddy-Resume.pdf");
const candidates = [
  process.env.CHROME_PATH,
  "/opt/pw-browsers/chromium-1194/chrome-linux/chrome",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const chrome = candidates.find((p) => existsSync(p));
if (!chrome) {
  console.error("No Chrome/Chromium found. Set CHROME_PATH.");
  process.exit(1);
}

execFileSync(chrome, [
  "--headless",
  "--disable-gpu",
  "--no-sandbox",
  "--no-pdf-header-footer",
  "--run-all-compositor-stages-before-draw",
  "--virtual-time-budget=4000",
  `--print-to-pdf=${out}`,
  url,
], { stdio: "inherit" });
console.log("Wrote", out);
