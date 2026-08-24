import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { FadeIn } from "@/components/ui/FadeIn";
import { services } from "@/content/services";

export function ServicesGrid() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Xizmatlar"
          title="Siz uchun nima qila olaman"
          description="Har bir loyiha aniq biznes maqsadidan kelib chiqib, individual yondashuv bilan ishlab chiqiladi."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <FadeIn key={service.slug} delay={index * 80}>
              <ServiceCard service={service} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
