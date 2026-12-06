import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex min-h-[55vh] flex-col justify-center py-16">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
        This contribution path does not exist.
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
        The project, evaluation or task you requested is not part of GitMerit. Return to
        the project discovery page or inspect the contributor ledger.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 bg-accent px-4 py-2.5 text-sm font-semibold text-canvas hover:bg-accent-strong"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Browse projects
        </Link>
        <Link
          href="/contributors"
          className="inline-flex items-center gap-2 border border-line-strong bg-panel px-4 py-2.5 text-sm font-semibold text-ink hover:border-accent hover:text-accent-ink"
        >
          Open the ledger
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </Container>
  );
}