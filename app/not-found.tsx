import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="blueprint grid min-h-dvh place-items-center px-4 text-center">
      <div>
        <p className="mono-label">Error 404 · signal lost</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">Nothing on this trace.</h1>
        <Link href="/" className="mt-8 inline-flex h-11 items-center rounded-full bg-fg px-5 text-sm font-medium text-bg">
          Back to the workspace
        </Link>
      </div>
    </main>
  );
}
