import { cn } from "@/lib/cn";
import { ICONS, type IconName } from "./icons";

export type { IconName };

export function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden className={cn("shrink-0", className)}>
      {ICONS[name].map((d) => (
        <path key={d} d={d} stroke="currentColor" strokeWidth={1.66667} strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
}
