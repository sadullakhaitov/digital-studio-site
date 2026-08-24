"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

function isStandaloneDemoRoute(pathname: string | null): boolean {
  if (!pathname) return false;
  return /^\/portfolio\/[^/]+\/demo(\/.*)?$/.test(pathname);
}

/**
 * Demo landing pages (/portfolio/[slug]/demo) render as standalone pages
 * without the studio's own header/footer, so they read as a separate site
 * rather than a page nested inside this one.
 */
export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  if (isStandaloneDemoRoute(pathname)) {
    return <>{children}</>;
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Asosiy kontentga o&apos;tish
      </a>
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}
