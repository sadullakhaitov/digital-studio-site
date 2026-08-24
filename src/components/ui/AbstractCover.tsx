import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

const gradients = [
  "radial-gradient(at 20% 20%, rgba(77,120,255,0.35), transparent 60%), radial-gradient(at 80% 85%, rgba(77,120,255,0.12), transparent 55%)",
  "radial-gradient(at 80% 25%, rgba(77,120,255,0.3), transparent 55%), radial-gradient(at 15% 80%, rgba(77,120,255,0.15), transparent 55%)",
  "radial-gradient(at 50% 85%, rgba(77,120,255,0.3), transparent 60%), radial-gradient(at 85% 15%, rgba(77,120,255,0.15), transparent 55%)",
  "radial-gradient(at 25% 70%, rgba(77,120,255,0.28), transparent 55%), radial-gradient(at 75% 20%, rgba(77,120,255,0.15), transparent 55%)",
];

interface AbstractCoverProps {
  seed: number;
  label: string;
  variant?: "browser" | "editorial";
  icon?: LucideIcon;
  className?: string;
}

/**
 * Generated abstract "product mockup" cover — used in place of real
 * screenshots/stock photography since none exist yet. Stays inside the
 * single accent-blue palette rather than introducing per-card hues.
 */
export function AbstractCover({ seed, label, variant = "browser", icon: Icon, className }: AbstractCoverProps) {
  const gradient = gradients[seed % gradients.length];

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-surface transition-[border-color,transform] duration-500 group-hover:scale-[1.02] group-hover:border-accent/50",
        className,
      )}
      style={{ backgroundImage: gradient }}
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
        aria-hidden="true"
      />

      {variant === "browser" ? (
        <div className="absolute inset-x-4 top-4 flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-foreground/15" />
          <span className="h-2 w-2 rounded-full bg-foreground/15" />
          <span className="h-2 w-2 rounded-full bg-foreground/15" />
          <span className="ml-2 h-4 w-2/5 max-w-40 rounded-full bg-foreground/10" />
        </div>
      ) : null}

      {Icon ? <Icon className="absolute right-4 top-4 h-6 w-6 text-accent/70" aria-hidden="true" /> : null}

      <div className="absolute inset-x-4 bottom-4 space-y-2" aria-hidden="true">
        <div className="h-2 w-2/3 rounded-full bg-foreground/10" />
        <div className="h-2 w-1/3 rounded-full bg-foreground/10" />
      </div>

      <span className="sr-only">{label}</span>
    </div>
  );
}
