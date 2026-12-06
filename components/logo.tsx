import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export function GitMeritMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "grid h-8 w-8 shrink-0 place-items-center border border-line bg-panel",
        className,
      )}
      aria-hidden="true"
    >
      <span className="flex h-4 items-end gap-[3px]">
        <span className="h-2 w-[3px] bg-accent" />
        <span className="h-4 w-[3px] bg-accent" />
        <span className="h-3 w-[3px] bg-accent" />
        <span className="h-1.5 w-[3px] bg-accent/45" />
      </span>
    </span>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="group flex items-center gap-2.5"
      aria-label="GitMerit home"
    >
      <GitMeritMark />
      <span className="leading-none">
        <span className="block text-[15px] font-semibold tracking-tight text-ink">
          GitMerit
        </span>
        {!compact ? (
          <span className="mt-1 hidden text-[9px] font-medium uppercase tracking-[0.15em] text-muted xl:block">
            Your contribution. Your share.
          </span>
        ) : null}
      </span>
    </Link>
  );
}

export function TextLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-1 text-sm font-medium text-accent-ink hover:text-accent",
        className,
      )}
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
    </Link>
  );
}