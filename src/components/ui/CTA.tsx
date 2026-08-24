import { Container } from "./Container";
import { Button } from "./Button";

interface CTAProps {
  eyebrow?: string;
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CTA({
  eyebrow,
  title,
  description,
  primaryLabel = "Loyiha boshlash",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
}: CTAProps) {
  return (
    <section className="border-t border-border bg-surface/40 py-20 sm:py-28">
      <Container className="text-center">
        {eyebrow ? (
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-accent">{eyebrow}</p>
        ) : null}
        <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-muted sm:text-lg">{description}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button href={primaryHref}>{primaryLabel} →</Button>
          {secondaryLabel && secondaryHref ? (
            <Button href={secondaryHref} variant="secondary">
              {secondaryLabel}
            </Button>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
