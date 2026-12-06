import { Container } from "@/components/ui";

export function DemoBanner() {
  return (
    <div className="border-b border-line bg-panel-muted">
      <Container className="flex min-h-7 items-center justify-center gap-2 py-1.5 text-center text-[10px] font-medium uppercase tracking-[0.12em] text-muted">
        <span className="h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
        <span className="sm:hidden">All projects, people and financials are fictional</span>
        <span className="hidden sm:inline">
          V0.1 · All projects, people and financials are fictional
        </span>
      </Container>
    </div>
  );
}
