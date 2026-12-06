import { cn } from "@/lib/cn";

const palettes = [
  "bg-accent-soft text-accent-ink",
  "bg-info-soft text-info",
  "bg-warn-soft text-warn",
  "bg-panel-muted text-ink-soft",
];

const sizes = {
  xs: "h-6 w-6 text-[9px]",
  sm: "h-8 w-8 text-[10px]",
  md: "h-10 w-10 text-xs",
  lg: "h-14 w-14 text-sm",
};

export function Avatar({
  initials,
  name,
  size = "sm",
  className,
}: {
  initials: string;
  name: string;
  size?: keyof typeof sizes;
  className?: string;
}) {
  const paletteIndex = [...initials].reduce(
    (total, character) => total + character.charCodeAt(0),
    0,
  ) % palettes.length;

  return (
    <span
      className={cn(
        "inline-grid shrink-0 place-items-center border border-line font-mono font-semibold",
        sizes[size],
        palettes[paletteIndex],
        className,
      )}
      title={name}
      aria-label={name}
    >
      {initials}
    </span>
  );
}