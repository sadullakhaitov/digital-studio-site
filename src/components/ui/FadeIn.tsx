import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Pure-CSS entrance animation (no IntersectionObserver). Plays once on
 * mount regardless of scroll position, so content stays visible even
 * without JavaScript — a scroll-gated version would leave below-the-fold
 * content permanently at opacity:0 whenever JS never runs.
 */
export function FadeIn({ children, className, delay = 0 }: FadeInProps) {
  const style: CSSProperties | undefined = delay ? { animationDelay: `${delay}ms` } : undefined;

  return (
    <div className={cn("animate-fade-up", className)} style={style}>
      {children}
    </div>
  );
}
