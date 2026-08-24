import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { CTA } from "@/components/ui/CTA";
import { FadeIn } from "@/components/ui/FadeIn";
import { services } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Xizmatlar",
  description:
    "Landing page, veb-sayt, Telegram bot va professional prezentatsiya yaratish xizmatlari. Har bir loyiha biznes maqsadingizga moslab ishlab chiqiladi.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-border py-16 sm:py-20">
        <Container>
          <Breadcrumbs items={[{ name: "Bosh sahifa", path: "/" }, { name: "Xizmatlar", path: "/services" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Xizmatlar"
            title="Biznesingiz uchun raqamli yechimlar"
            description="Landing page'dan tortib Telegram botgacha — har bir xizmat aniq biznes maqsadiga xizmat qilish uchun ishlab chiqiladi."
            className="mt-8 max-w-3xl"
          />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <FadeIn key={service.slug} delay={index * 80}>
                <ServiceCard service={service} />
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <CTA
        eyebrow="Aloqa"
        title="Qaysi xizmat kerakligiga aniq emasmisiz?"
        description="Loyihangiz haqida qisqacha yozing — birga eng to'g'ri yechimni tanlaymiz."
        primaryLabel="Bog'lanish"
        primaryHref="/contact"
      />
    </>
  );
}
