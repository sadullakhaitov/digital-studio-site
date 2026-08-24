"use client";

import type { MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface CursorGlowProps {
  children: ReactNode;
  className?: string;
}

/**
 * Wraps content with a soft radial glow that follows the cursor, layered
 * behind the children. Pure hover feedback (no looping animation), so it's
 * left enabled under prefers-reduced-motion.
 */
export function CursorGlow({ children, className }: CursorGlowProps) {
  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    event.currentTarget.style.setProperty("--glow-x", `${x}%`);
    event.currentTarget.style.setProperty("--glow-y", `${y}%`);
  }

  return (
    <div onMouseMove={handleMouseMove} className={cn("relative", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(480px circle at var(--glow-x, 50%) var(--glow-y, 20%), rgba(77,120,255,0.16), transparent 70%)",
        }}
      />
      {children}
    </div>
  );
}
