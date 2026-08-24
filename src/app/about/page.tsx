import type { Metadata } from "next";
import Link from "next/link";
import { Code2, Handshake, MessageCircle, Target } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CTA } from "@/components/ui/CTA";
import { FadeIn } from "@/components/ui/FadeIn";
import { siteConfig } from "@/config/site";
import { services } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Men haqimda",
  description:
    "Veb-dasturchi va raqamli yechimlar bo'yicha mutaxassis bilan tanishing — ish yondashuvi, texnologiyalar va falsafasi.",
  path: "/about",
});

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Telegram Bot API",
  "Supabase",
  "PostgreSQL",
  "Figma",
  "PowerPoint",
];

const principles = [
  {
    icon: Target,
    title: "Aniq maqsad",
    description: "Har bir loyiha ortida aniq biznes maqsadi bo'lishi kerak — chiroyli ko'rinish yetarli emas.",
  },
  {
    icon: MessageCircle,
    title: "Ochiq muloqot",
    description: "Loyiha davomida har bir bosqich mijoz bilan kelishilgan holda olib boriladi.",
  },
  {
    icon: Handshake,
    title: "Mas'uliyat",
    description: "Berilgan muddat va kelishuvlarga jiddiy yondashaman.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-border py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <Breadcrumbs items={[{ name: "Bosh sahifa", path: "/" }, { name: "Men haqimda", path: "/about" }]} />
            <div className="mt-8 flex aspect-square w-full max-w-xs items-center justify-center rounded-3xl border border-border bg-surface">
              <Code2 className="h-20 w-20 text-accent" aria-hidden="true" />
            </div>
          </div>
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-accent">Men haqimda</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {siteConfig.name}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
              Men bizneslar va shaxslar uchun foydali va zamonaviy raqamli yechimlar yaratishga yo&apos;naltirilgan
              dasturchiman. Landing page, veb-sayt, Telegram bot va prezentatsiya — har biri aniq maqsad va
              auditoriyaga mos ravishda ishlab chiqiladi.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Mening ishimdagi asosiy tamoyil — natija berish. Dizayn chiroyli bo&apos;lishi kifoya emas, u biznes
              uchun real foyda keltirishi kerak.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-border py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Nima qilaman" title="Xizmat yo'nalishlarim" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="block rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/50"
                >
                  <p className="font-semibold text-foreground">{service.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{service.shortDescription}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-b border-border py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Yondashuv" title="Qanday ishlayman" />
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {principles.map((principle, index) => (
              <FadeIn key={principle.title} delay={index * 80}>
                <principle.icon className="h-6 w-6 text-accent" aria-hidden="true" />
                <h3 className="mt-4 text-base font-semibold text-foreground">{principle.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{principle.description}</p>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Texnologiyalar" title="Ishlatadigan vositalarim" />
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-border bg-surface px-4 py-2 text-sm text-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CTA
        eyebrow="Aloqa"
        title="Birga ishlaymizmi?"
        description="Loyihangiz haqida gaplashishga tayyorman."
        primaryLabel="Loyiha boshlash"
        primaryHref="/contact"
        secondaryLabel="Portfolio"
        secondaryHref="/portfolio"
      />
    </>
  );
}
