import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

interface DemoBannerProps {
  projectSlug: string;
  accentClassName: string;
}

export function DemoBanner({ projectSlug, accentClassName }: DemoBannerProps) {
  return (
    <div className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-black/70 px-5 py-3 text-sm backdrop-blur-md sm:px-8">
      <Link
        href={`/portfolio/${projectSlug}`}
        className="inline-flex items-center gap-1.5 font-medium text-white/80 transition-colors hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Portfolioga qaytish
      </Link>
      <p className="hidden text-white/55 sm:block">
        Bu — <span className="font-medium text-white">namuna landing page</span>, {siteConfig.name} tomonidan
        yaratilgan.
      </p>
      <Link
        href="/contact"
        className={cn(
          "rounded-full px-4 py-1.5 text-xs font-semibold text-black transition-transform hover:scale-105",
          accentClassName,
        )}
      >
        Shunga o&apos;xshash sahifa buyurtma qilish
      </Link>
    </div>
  );
}
