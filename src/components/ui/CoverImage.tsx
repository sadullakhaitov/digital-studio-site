import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { AbstractCover } from "./AbstractCover";
import { cn } from "@/lib/cn";

interface CoverImageProps {
  src?: string;
  alt?: string;
  seed: number;
  label: string;
  variant?: "browser" | "editorial";
  icon?: LucideIcon;
  className?: string;
  priority?: boolean;
  sizes?: string;
  /** Applies a slow zoom on the nearest .group hover (used in card grids). */
  zoomOnHover?: boolean;
}

/**
 * Renders a real photo when one is set on the content item, otherwise falls
 * back to the generated AbstractCover — keeps future items without a photo
 * looking intentional instead of broken.
 */
export function CoverImage({
  src,
  alt,
  seed,
  label,
  variant,
  icon,
  className,
  priority,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  zoomOnHover = false,
}: CoverImageProps) {
  if (!src) {
    return <AbstractCover seed={seed} label={label} variant={variant} icon={icon} className={className} />;
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-300",
        zoomOnHover && "group-hover:border-accent/50",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt ?? label}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover", zoomOnHover && "transition-transform duration-700 ease-out group-hover:scale-110")}
      />
    </div>
  );
}
