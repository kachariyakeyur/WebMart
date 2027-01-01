import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
      <span className="inline-flex rounded-full bg-lime px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-ink">
        Page not found
      </span>
      <h1 className="mt-6 font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-ink">
        404 — wrong turn.
      </h1>
      <p className="mt-4 max-w-md text-base text-muted">
        That page doesn&apos;t exist on WebMartis. Head back home or start planning
        your website right away.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-lime hover:bg-ink-soft"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/plan/"
          className="inline-flex items-center gap-2 rounded-full bg-electric px-6 py-3 text-sm font-semibold text-white hover:bg-electric-dark"
        >
          <span>Plan Your Website</span>
        </Link>
      </div>
    </section>
  );
}
