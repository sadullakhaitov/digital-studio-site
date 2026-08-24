import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AbstractCover } from "@/components/ui/AbstractCover";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <CursorGlow className="overflow-hidden border-b border-border">
      <section className="relative">
        <div
          className="pointer-events-none absolute -left-24 top-[-6rem] -z-10 h-72 w-72 animate-drift rounded-full bg-accent/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-16 top-24 -z-10 h-80 w-80 animate-drift-slow rounded-full bg-accent/10 blur-3xl"
          aria-hidden="true"
        />

        <Container className="grid gap-14 py-20 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-32">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-accent">{siteConfig.positioning}</p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {siteConfig.heroHeadline}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{siteConfig.heroSubtext}</p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button href="/contact">Loyiha boshlash →</Button>
              <Button href="/portfolio" variant="secondary">
                Ishlarimni ko&apos;rish
              </Button>
            </div>
          </div>

          <div className="relative">
            <AbstractCover seed={0} label="Loyiha vitrinasi" className="aspect-[4/3] w-full" />
            <div className="absolute -bottom-6 -left-6 hidden w-48 rounded-2xl border border-border bg-surface p-4 shadow-xl shadow-black/40 sm:block">
              <p className="text-xs text-muted">Konversiyaga yo&apos;naltirilgan</p>
              <p className="mt-1 text-sm font-semibold text-foreground">Landing page + Telegram bot</p>
            </div>
          </div>
        </Container>
      </section>
    </CursorGlow>
  );
}
