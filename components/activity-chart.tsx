import type { ActivityWeek } from "@/lib/data";
import { formatInteger } from "@/lib/format";

export function ActivityChart({ weeks }: { weeks: ActivityWeek[] }) {
  const maximum = Math.max(1, ...weeks.map((week) => week.merit));

  return (
    <div>
      <div
        className="grid h-32 grid-cols-8 items-end gap-1.5 border-b border-line pb-px"
        role="img"
        aria-label={`Weekly merit awards: ${weeks
          .map((week) => `${week.label}, ${week.merit} points`)
          .join("; ")}`}
      >
        {weeks.map((week) => {
          const height = week.merit === 0 ? 2 : Math.max(8, Math.round((week.merit / maximum) * 100));
          return (
            <div
              key={week.weekStart}
              className="flex h-full flex-col justify-end"
              title={`Week of ${week.label}: ${formatInteger(week.merit)} merit`}
            >
              <div
                className={
                  week.merit === 0
                    ? "w-full bg-line-strong"
                    : "w-full bg-accent/80 hover:bg-accent"
                }
                style={{ height: `${height}%` }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-2 grid grid-cols-8 gap-1.5">
        {weeks.map((week) => (
          <span
            key={week.weekStart}
            className="truncate text-center text-[9px] tabular-nums text-faint"
          >
            {week.label}
          </span>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-muted">
        Merit awarded per week, derived from ledger events.
      </p>
    </div>
  );
}