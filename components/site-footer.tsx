import Link from "next/link";
import { ArrowUpRight, Scale } from "lucide-react";

import { Container } from "@/components/ui";
import { GitMeritMark } from "@/components/logo";

const footerNav = [
  { href: "/projects", label: "Projects" },
  { href: "/tasks", label: "Task marketplace" },
  { href: "/evaluations", label: "Evaluations" },
  { href: "/contributors", label: "Contributors" },
  { href: "/revenue", label: "Revenue simulator" },
  { href: "/beyond-software", label: "Beyond software" },
];

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-line bg-panel">
      <Container className="py-12">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <GitMeritMark />
              <div>
                <p className="text-[15px] font-semibold tracking-tight text-ink">GitMerit</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.15em] text-muted">
                  Your contribution. Your share.
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
              An open-source economy for merit-based, AI-assisted software development.
              Verified contributions earn merit and a share of distributable revenue.
            </p>
            <Link
              href="/manifesto"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink hover:text-accent"
            >
              Read the manifesto
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              Explore
            </p>
            <ul className="mt-4 grid gap-2.5">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-ink-soft hover:text-accent-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              Status
            </p>
            <div className="mt-4 border border-line bg-canvas p-4">
              <div className="flex items-start gap-3">
                <Scale className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-ink">Transparent by design</p>
                  <p className="mt-1 text-xs leading-5 text-muted">
                    Every award and payout can be recomputed from the shared ledger.
                  </p>
                </div>
              </div>
            </div>
            <p className="mt-3 text-[11px] leading-5 text-faint">
              Forkable by design. The rules are open to challenge.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-line pt-5 text-[11px] text-muted">
          <p>© 2026 GitMerit</p>
        </div>
      </Container>
    </footer>
  );
}