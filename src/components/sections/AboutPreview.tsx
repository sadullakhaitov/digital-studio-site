import Link from "next/link";
import { ArrowRight, Code2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { siteConfig } from "@/config/site";

const skills = ["Next.js", "TypeScript", "Tailwind CSS", "Telegram Bot API", "Supabase", "UI/UX dizayn"];

export function AboutPreview() {
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <FadeIn className="mx-auto flex aspect-square w-48 items-center justify-center rounded-full border border-border bg-surface sm:w-56 lg:mx-0">
          <Code2 className="h-16 w-16 text-accent" aria-hidden="true" />
        </FadeIn>
        <FadeIn>
          <p className="text-sm font-medium uppercase tracking-wider text-accent">Men haqimda</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {siteConfig.name}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Men bizneslar va shaxslar uchun foydali va zamonaviy raqamli yechimlar yaratishga yo&apos;naltirilgan
            dasturchiman. Har bir loyihada nafaqat chiroyli, balki real natija beradigan yechimlarni maqsad qilaman.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li key={skill} className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-muted">
                {skill}
              </li>
            ))}
          </ul>
          <Link href="/about" className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
            Men haqimda ko&apos;proq
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </FadeIn>
      </Container>
    </section>
  );
}
