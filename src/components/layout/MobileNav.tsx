"use client";

import Link from "next/link";
import { mainNav, headerCta } from "@/content/nav";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function MobileNav({ open, id }: { open: boolean; id: string }) {
  return (
    <div
      id={id}
      inert={!open}
      className={cn(
        "grid overflow-hidden border-b border-border bg-background transition-[grid-template-rows] duration-300 ease-out lg:hidden",
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
      )}
    >
      <div className="min-h-0">
        <nav aria-label="Mobil navigatsiya" className="flex flex-col gap-1 px-5 py-4">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-surface"
            >
              {item.label}
            </Link>
          ))}
          <Button href="/contact" className="mt-3 w-full">
            {headerCta} →
          </Button>
        </nav>
      </div>
    </div>
  );
}
